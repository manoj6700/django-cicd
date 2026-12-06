
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Downloading AI Scholars source code'
                checkout scm
            }
        }

        stage('Backend Dependencies') {
    steps {
        dir('backend') {
            sh '''
                set -e

                echo "Python version:"
                python3 --version

                echo "Creating virtual environment..."
                python3 -m venv venv

                echo "Upgrading pip..."
                ./venv/bin/python -m pip install --upgrade pip

                echo "Installing requirements..."
                ./venv/bin/python -m pip install -r requirements.txt

                echo "Checking installed dependencies..."
                ./venv/bin/python -m pip list

                echo "Backend setup completed!"
            '''
        }
    }
}

        stage('Frontend Dependencies') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                }
            }
        }

        stage('Frontend Build') {
            steps {
                dir('frontend') {
                    sh 'npm run build'
                }
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker compose up -d'
            }
        }

        stage('Verify') {
            steps {
                sh 'docker compose ps'
            }
        }
    }

    post {
        success {
            echo 'AI Scholars deployed successfully!'
        }

        failure {
            echo 'AI Scholars deployment failed!'
        }
    }
}

