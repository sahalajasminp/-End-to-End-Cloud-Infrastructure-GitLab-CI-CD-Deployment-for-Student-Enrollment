terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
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
  key_name      = "your-aws-keypair-name" # Replace with your AWS EC2 Key Pair name
}

output "alb_dns_name" {
  value = module.web.alb_dns_name
}

output "ec2_public_ip" {
  value = module.web.ec2_public_ip
}

output "route53_nameservers" {
  value = module.web.route53_nameservers
}
