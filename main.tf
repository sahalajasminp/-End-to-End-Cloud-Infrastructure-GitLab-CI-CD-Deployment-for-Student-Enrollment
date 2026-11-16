terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 4.16"
    }
  }
  required_version = ">= 1.2.0"
}

provider "aws" {
  region = "ap-south-1"
}

module "web" {
  source = "./modules/web"

  project_name  = "student-enrollment"
  domain_name   = "student-enrollment.site"
  instance_type = "t3.micro"
  vpc_id        = "vpc-xxxxxxxx"
  subnet_ids    = ["subnet-aaaaaaaa", "subnet-bbbbbbbb"]
  eks_role_arn  = "arn:aws:iam::123456789012:role/eks-cluster-role"
  node_role_arn = "arn:aws:iam::123456789012:role/eks-node-role"
}

output "alb_dns_name" {
  value = module.web.alb_dns_name
}

output "ec2_public_ip" {
  value = module.web.ec2_public_ip
}
