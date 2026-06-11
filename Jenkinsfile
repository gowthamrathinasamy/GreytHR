pipeline {
    agent any

    environment {
        GREYTHR_URL = credentials('GREYTHR_URL')
        GREYTHR_USERNAME = credentials('GREYTHR_USERNAME')
        GREYTHR_PASSWORD = credentials('GREYTHR_PASSWORD')
        GREYTHR_HOME_URL = credentials('GREYTHR_HOME_URL')
        BOT_TOKEN = credentials('BOT_TOKEN')
        CHAT_ID = credentials('CHAT_ID')
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npx playwright test > result.log 2>&1'
            }
        }
    }

   post {
    always {
        script {
            def message = readFile('status.txt').trim()

            writeFile file: 'telegram_message.txt', text: message

            withCredentials([
                string(credentialsId: 'BOT_TOKEN', variable: 'BOT_TOKEN'),
                string(credentialsId: 'CHAT_ID', variable: 'CHAT_ID')
            ]) {
                sh '''
                curl -s -X POST \
                "https://api.telegram.org/bot$BOT_TOKEN/sendMessage" \
                -d chat_id="$CHAT_ID" \
                --data-urlencode text@telegram_message.txt
                '''
            }
        }
    }
}
}