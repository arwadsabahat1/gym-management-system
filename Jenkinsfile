pipeline {
    agent any

    stages {

        stage('Clone Repo') {
            steps {
                git branch: 'main', url: 'https://github.com/arwadsabahat1/gym-management-system.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t gym-app .'
            }
        }

        stage('Stop Old Container') {
            steps {
                sh 'docker stop gym-app-container || true'
                sh 'docker rm gym-app-container || true'
            }
        }

        stage('Run Container') {
            steps {
                sh 'docker run -d -p 3001:3000 --name gym-app-container gym-app'
            }
        }
    }
}
