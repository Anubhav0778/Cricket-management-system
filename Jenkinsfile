pipeline {
    agent any

    environment {
        APP_DIR = '/home/ec2-user/cricket-app/backend'
        NODE_ENV = 'production'
    }

    stages {

        stage('Checkout Code') {
            steps {
                echo 'Pulling latest code from GitHub...'
                git branch: 'main', url: 'https://github.com/YOUR_USERNAME/cricket-management.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('backend') {
                    echo 'Installing Node.js packages...'
                    sh 'npm install'
                }
            }
        }

        stage('Run Tests') {
            steps {
                dir('backend') {
                    echo 'Running unit tests...'
                    sh 'npm test'
                }
            }
            post {
                always {
                    echo 'Test stage complete.'
                }
                failure {
                    echo 'Tests FAILED! Stopping deployment.'
                }
            }
        }

        stage('Deploy to EC2') {
            when {
                branch 'main'
            }
            steps {
                echo 'Deploying to AWS EC2...'
                sh '''
                    cd backend
                    pm2 stop cricket-api || true
                    pm2 start server.js --name cricket-api
                    pm2 save
                '''
            }
        }

        stage('Health Check') {
            steps {
                echo 'Checking if API is running...'
                sh 'curl -f http://localhost:3000/api/health || exit 1'
            }
        }
    }

    post {
        success {
            echo 'BUILD SUCCESS: Cricket Management System deployed!'
        }
        failure {
            echo 'BUILD FAILED: Check logs above for errors.'
        }
    }
}
