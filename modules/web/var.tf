variable "project_name" {
  description = "Prefix name for all AWS resources"
  type        = string
  default     = "student-enrollment"
}

variable "domain_name" {
  description = "Custom domain name for Route 53"
  type        = string
  default     = "student-enrollment.site"
}

variable "instance_type" {
  description = "EC2 instance type for management/bastion host"
  type        = string
  default     = "t3.micro"
}

variable "vpc_id" {
  description = "Target VPC ID for EC2, EKS, and ALB"
  type        = string
}

variable "subnet_ids" {
  description = "List of at least two subnet IDs across different AZs"
  type        = list(string)

}

variable "eks_role_arn" {
  description = "IAM Role ARN for the EKS control plane"
  type        = string
}

variable "node_role_arn" {
  description = "IAM Role ARN for the EKS worker nodes"
  type        = string
}



variable "region" {
  type = string
  default = "ap-south-1"
}


variable "ssh_ingress_cidr" {
  description = "Your public IP address in CIDR notation, such as 203.0.113.10/32"
  type        = string
}
