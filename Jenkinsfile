pipeline {
    agent any

    environment {
        AWS_ACCOUNT_ID = 'your-aws-account-id' // User should replace this
        AWS_DEFAULT_REGION = 'us-east-1'
        FRONTEND_IMAGE_REPO = 'ideaforge-frontend'
        BACKEND_IMAGE_REPO = 'ideaforge-backend'
        ECR_REGISTRY = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_DEFAULT_REGION}.amazonaws.com"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Frontend Dependencies...'
                sh 'npm install'
                
                echo 'Installing Backend Dependencies...'
                dir('ideavault-feature-source') {
                    sh 'npm install'
                }
            }
        }

        stage('Lint & Build') {
            steps {
                echo 'Building Frontend...'
                sh 'npm run build'
                
                echo 'Building Backend...'
                dir('ideavault-feature-source') {
                    sh 'npm run build'
                }
            }
        }

        stage('Docker Build & Tag') {
            steps {
                script {
                    echo "Building Frontend Docker Image..."
                    dockerFrontend = docker.build("${FRONTEND_IMAGE_REPO}:${env.BUILD_NUMBER}", "-f Dockerfile.frontend .")
                    
                    echo "Building Backend Docker Image..."
                    dir('ideavault-feature-source') {
                        dockerBackend = docker.build("${BACKEND_IMAGE_REPO}:${env.BUILD_NUMBER}", "-f Dockerfile.backend .")
                    }
                }
            }
        }

        stage('Push to AWS ECR') {
            steps {
                script {
                    withAWS(credentials: 'aws-creds', region: "${AWS_DEFAULT_REGION}") {
                        sh "aws ecr get-login-password --region ${AWS_DEFAULT_REGION} | docker login --username AWS --password-stdin ${ECR_REGISTRY}"
                        
                        echo "Pushing Frontend Image..."
                        sh "docker tag ${FRONTEND_IMAGE_REPO}:${env.BUILD_NUMBER} ${ECR_REGISTRY}/${FRONTEND_IMAGE_REPO}:latest"
                        sh "docker tag ${FRONTEND_IMAGE_REPO}:${env.BUILD_NUMBER} ${ECR_REGISTRY}/${FRONTEND_IMAGE_REPO}:${env.BUILD_NUMBER}"
                        sh "docker push ${ECR_REGISTRY}/${FRONTEND_IMAGE_REPO}:latest"
                        sh "docker push ${ECR_REGISTRY}/${FRONTEND_IMAGE_REPO}:${env.BUILD_NUMBER}"

                        echo "Pushing Backend Image..."
                        sh "docker tag ${BACKEND_IMAGE_REPO}:${env.BUILD_NUMBER} ${ECR_REGISTRY}/${BACKEND_IMAGE_REPO}:latest"
                        sh "docker tag ${BACKEND_IMAGE_REPO}:${env.BUILD_NUMBER} ${ECR_REGISTRY}/${BACKEND_IMAGE_REPO}:${env.BUILD_NUMBER}"
                        sh "docker push ${ECR_REGISTRY}/${BACKEND_IMAGE_REPO}:latest"
                        sh "docker push ${ECR_REGISTRY}/${BACKEND_IMAGE_REPO}:${env.BUILD_NUMBER}"
                    }
                }
            }
        }

        stage('Deploy to AWS') {
            steps {
                // Here you would typically trigger an update to ECS or EKS
                // For example, updating an ECS service:
                // sh "aws ecs update-service --cluster my-cluster --service my-service --force-new-deployment"
                echo 'Deployment stage - Add your AWS deployment commands here (ECS/EKS/EC2).'
            }
        }
    }

    post {
        always {
            cleanWs()
        }
        success {
            echo 'Build and Deployment Successful!'
        }
        failure {
            echo 'Build failed. Please check the logs.'
        }
    }
}
