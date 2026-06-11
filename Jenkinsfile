pipeline {
    agent any

    environment {
        GREYTHR_URL = credentials('GREYTHR_URL')
        GREYTHR_USERNAME = credentials('GREYTHR_USERNAME')
        GREYTHR_PASSWORD = credentials('GREYTHR_PASSWORD')
        GREYTHR_HOME_URL = credentials('GREYTHR_HOME_URL')
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npx playwright test'
            }
        }
    }
}
