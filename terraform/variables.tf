variable "aws_region" {
  description = "AWS region to deploy to"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Name of the project"
  type        = string
  default     = "cfo-tech-casos-exito"
}

variable "db_password" {
  description = "Password for the RDS instance"
  type        = string
  sensitive   = true
}

variable "db_user" {
  description = "Username for the RDS instance"
  type        = string
  default     = "strapi"
}

variable "allowed_ssh_cidr" {
  description = "CIDR block allowed to SSH into EC2 instances. Set to your office/VPN IP (e.g. 203.0.113.0/32)."
  type        = string
}

variable "vpc_cidr" {
  description = "CIDR block for the VPC. Change to avoid conflicts with existing VPCs or VPN ranges."
  type        = string
  default     = "10.43.0.0/16"
}

variable "github_repo" {
  description = "GitHub repository in owner/repo format (e.g. myorg/cfo-tech-casos-exito). Used to scope the OIDC trust policy."
  type        = string
}

variable "ec2_key_pair_name" {
  description = "Name of an existing EC2 Key Pair for SSH access. Set to null to disable key-based SSH (use SSM instead)."
  type        = string
  default     = null
  nullable    = true
}

variable "allowed_admin_cidrs" {
  description = "List of CIDR blocks allowed to access the Strapi admin (port 1337). Add your public IP as X.X.X.X/32."
  type        = list(string)
  default     = []
}
