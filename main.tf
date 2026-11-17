terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    tls = {
      source  = "hashicorp/tls"
      version = "~> 4.0"
    }
    local = {
      source  = "hashicorp/local"
      version = "~> 2.4"
    }
  }
  required_version = ">= 1.2.0"
}

provider "aws" {
  region = "ap-south-1"
}



module "web" {
  source = "./modules/web"

  project_name     = "student-enrollment"
  domain_name      = "student-enrollment.site"
  instance_type    = "t3.micro"
  vpc_id           = module.vpc.vpc_id
  subnet_ids       = module.vpc.public_subnets
  eks_role_arn     = aws_iam_role.eks_cluster.arn
  node_role_arn    = aws_iam_role.eks_nodes.arn
  ssh_ingress_cidr = var.ssh_ingress_cidr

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
