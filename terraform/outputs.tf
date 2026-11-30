output "instance_id" {
  description = "EC2 instance ID (set as EC2_INSTANCE_ID secret in GitHub)"
  value       = aws_instance.app.id
}

output "public_ip" {
  description = "Public IP of the EC2 instance"
  value       = aws_eip.app_eip.public_ip
}

output "rds_endpoint" {
  description = "Endpoint of the RDS PostgreSQL instance"
  value       = aws_db_instance.postgres.endpoint
}

output "s3_bucket_name" {
  description = "Name of the S3 bucket for Strapi uploads"
  value       = aws_s3_bucket.strapi_uploads.id
}

output "s3_bucket_url" {
  description = "Public URL of the S3 bucket"
  value       = "https://${aws_s3_bucket.strapi_uploads.bucket_regional_domain_name}"
}
