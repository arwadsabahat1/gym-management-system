







pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/arwadsabahat1/gym-management-system.git'
            }
        }

        stage('Deploy Part II') {
            steps {
                sh 'docker-compose -p gymci -f docker-compose.jenkins.yml down || true'
                sh 'docker-compose -p gymci -f docker-compose.jenkins.yml up -d'
            }
        }
    }
}
