pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/arwadsabahat1/gym-management-system.git'
            }
        }

        stage('Stop Old Part II Containers') {
            steps {
                sh 'docker stop gym-app-ci || true'
                sh 'docker rm gym-app-ci || true'
                sh 'docker stop gym-mongo-ci || true'
                sh 'docker rm gym-mongo-ci || true'
            }
        }

        stage('Run Mongo Part II') {
            steps {
                sh 'docker volume create mongo_ci_data || true'
                sh 'docker run -d --name gym-mongo-ci -p 27018:27017 -v mongo_ci_data:/data/db mongo:6'
            }
        }

        stage('Build App Image') {
            steps {
                sh 'docker build -t gym-app .'
            }
        }

        stage('Run App Part II') {
            steps {
                sh """
                docker run -d --name gym-app-ci \
                  -p 3001:3000 \
                  -e PORT=3000 \
                  -e MONGO_URI='mongodb+srv://admin123:admin123@clustergymmanagementpro.yqpnxfr.mongodb.net/?retryWrites=true&w=majority' \
                  gym-app
                """
            }
        }
    }
}
