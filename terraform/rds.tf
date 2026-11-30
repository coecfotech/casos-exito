resource "aws_db_subnet_group" "main" {
  name       = "${var.project_name}-db-subnet-group"
  subnet_ids = [aws_subnet.private_1.id, aws_subnet.private_2.id]

  tags = {
    Name = "${var.project_name}-db-subnet-group"
  }
}

resource "aws_db_instance" "postgres" {
  identifier                = "${var.project_name}-db"
  instance_class            = "db.t4g.micro"
  allocated_storage         = 20
  engine                    = "postgres"
  engine_version            = "16.13"
  db_name                   = "strapi"
  username                  = var.db_user
  password                  = var.db_password
  db_subnet_group_name      = aws_db_subnet_group.main.name
  vpc_security_group_ids    = [aws_security_group.rds_sg.id]
  publicly_accessible       = false
  skip_final_snapshot       = false
  final_snapshot_identifier = "${var.project_name}-db-final-snapshot"
  deletion_protection       = true
  storage_encrypted         = true
  backup_retention_period   = 7

  tags = {
    Name = "${var.project_name}-db"
  }
}
