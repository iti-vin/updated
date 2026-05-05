pipeline {

    agent { label 'windows' }
    
    tools { nodejs 'NodeJS_24' }
	
	environment {
        NPM_CONFIG_CACHE = "${env.WORKSPACE}/.npm-cache"
    }
    
    options {
        skipDefaultCheckout()
        disableConcurrentBuilds()
        timestamps()
    }

    parameters {
        string(name: 'PUBLISH_DIR', defaultValue: 'dist', description: 'Publish output folder relative to workspace')
        string(name: 'MSDEPLOY', defaultValue: 'C:\\Program Files\\IIS\\Microsoft Web Deploy V3\\msdeploy.exe', description: 'Web Deploy Path')

        string(name: 'PROD_BRANCH', defaultValue: 'main', description: 'Primary branch mapped to Stable environment')
        string(name: 'RELEASE_BRANCH', defaultValue: 'release', description: 'Branch mapped to Release environment')
        string(name: 'QA_BRANCH', defaultValue: 'staging', description: 'Branch mapped to QA environment')
        string(name: 'DEV_BRANCH', defaultValue: 'dev', description: 'Branch mapped to Development environment')

        string(name: 'PROD_IIS_SERVER', defaultValue: '20.247.177.241', description: 'Production IIS Server')
        string(name: 'PROD_WEB_DEPLOY_PORT', defaultValue: '8172', description: 'Production Web Deploy Port')
        string(name: 'PROD_IIS_SITE', defaultValue: 'hrdotnet-v2-fe-main', description: 'Production IIS Site')
        string(name: 'PROD_IIS_APP_PATH', defaultValue: 'hrdotnet-v2-fe-main', description: 'Production IIS Path')

        string(name: 'RELEASE_IIS_SERVER', defaultValue: '20.247.177.241', description: 'Release Candidate IIS Server')
        string(name: 'RELEASE_WEB_DEPLOY_PORT', defaultValue: '8172', description: 'Release Candidate Web Deploy Port')
        string(name: 'RELEASE_IIS_SITE', defaultValue: 'hrdotnet-v2-fe-release', description: 'Release Candidate IIS Site')
        string(name: 'RELEASE_IIS_APP_PATH', defaultValue: 'hrdotnet-v2-fe-release', description: 'Release Candidate IIS App Path')

        string(name: 'QA_IIS_SERVER', defaultValue: '10.0.0.92', description: 'QA IIS Server')
        string(name: 'QA_WEB_DEPLOY_PORT', defaultValue: '8273', description: 'QA Web Deploy Port')
        string(name: 'QA_IIS_SITE', defaultValue: 'hrdotnet_fe-jenkins-qa', description: 'QA IIS Site')
        string(name: 'QA_IIS_APP_PATH', defaultValue: 'hrdotnet_fe-jenkins-qa', description: 'QA IIS App Path')
        
        string(name: 'DEV_IIS_SERVER', defaultValue: '10.0.0.92', description: 'Development IIS Server')
        string(name: 'DEV_WEB_DEPLOY_PORT', defaultValue: '8273', description: 'Development Web Deploy Port')
        string(name: 'DEV_IIS_SITE', defaultValue: 'hrdotnet_fe-jenkins-dev', description: 'Development IIS Site')
        string(name: 'DEV_IIS_APP_PATH', defaultValue: 'hrdotnet_fe-jenkins-dev', description: 'Development IIS Path')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                
                bat 'git fetch --tags --force'
                bat 'git rev-parse HEAD'
                                
                echo "Branch: ${env.BRANCH_NAME}"
                echo "Change request: ${env.CHANGE_ID ? 'yes' : 'no'}"
            }
        }

        stage('Resolve Deployment Target') {
            steps {
                script {
                    env.TARGET_ENV = ''
                    env.TARGET_IIS_SERVER = ''
                    env.TARGET_WEB_DEPLOY_PORT = ''
                    env.TARGET_IIS_SITE = ''
                    env.TARGET_IIS_APP_PATH = ''

                    if (env.BRANCH_NAME == params.RELEASE_BRANCH) {
                        env.TARGET_ENV = 'release'
                        env.TARGET_IIS_SERVER = params.RELEASE_IIS_SERVER
                        env.TARGET_WEB_DEPLOY_PORT = params.RELEASE_WEB_DEPLOY_PORT
                        env.TARGET_IIS_SITE = params.RELEASE_IIS_SITE
                        env.TARGET_IIS_APP_PATH = params.RELEASE_IIS_APP_PATH
                    } else if (env.BRANCH_NAME == params.QA_BRANCH) {
                        env.TARGET_ENV = 'qa'
                        env.TARGET_IIS_SERVER = params.QA_IIS_SERVER
                        env.TARGET_WEB_DEPLOY_PORT = params.QA_WEB_DEPLOY_PORT
                        env.TARGET_IIS_SITE = params.QA_IIS_SITE
                        env.TARGET_IIS_APP_PATH = params.QA_IIS_APP_PATH
                    } else if (env.BRANCH_NAME == params.DEV_BRANCH) {
                        env.TARGET_ENV = 'dev'
                        env.TARGET_IIS_SERVER = params.DEV_IIS_SERVER
                        env.TARGET_WEB_DEPLOY_PORT = params.DEV_WEB_DEPLOY_PORT
                        env.TARGET_IIS_SITE = params.DEV_IIS_SITE
                        env.TARGET_IIS_APP_PATH = params.DEV_IIS_APP_PATH
                    } else if (env.BRANCH_NAME == params.PROD_BRANCH) {
                        env.TARGET_ENV = 'prod'
                        env.TARGET_IIS_SERVER = params.PROD_IIS_SERVER
                        env.TARGET_WEB_DEPLOY_PORT = params.PROD_WEB_DEPLOY_PORT
                        env.TARGET_IIS_SITE = params.PROD_IIS_SITE
                        env.TARGET_IIS_APP_PATH = params.PROD_IIS_APP_PATH
                    }

                    env.CAN_DEPLOY = (env.TARGET_ENV?.trim() && !env.CHANGE_ID) ? 'true' : 'false'

                    if (env.TARGET_ENV?.trim()) {
                        echo "Deployment environment resolved to '${env.TARGET_ENV}'."
                    } else {
                        echo "No deployment environment mapped for branch '${env.BRANCH_NAME}'. Build/test only."
                    }

                    if (env.CHANGE_ID) {
                        echo "PR build detected (CHANGE_ID=${env.CHANGE_ID}). Deployment is disabled."
                    }
                }
            }
        }
        
        stage('Install Dependencies') {
            steps {
                bat 'dotnet tool install --tool-path .tmp-tools nbgv'
				cache(maxCacheSize: 250, caches: [arbitraryFileCache(path: "${env.NPM_CONFIG_CACHE}", cacheValidityDecidingFile: 'package-lock.json')]) {
					bat "npm ci --cache ${env.NPM_CONFIG_CACHE}"
				}
            }
        }

        stage('Set Version') {
            steps {
                script {
                    env.APP_VERSION = bat(script: '@.tmp-tools\\nbgv get-version -v SimpleVersion', returnStdout: true).trim()
                    echo "App Version: ${env.APP_VERSION}"
                    currentBuild.displayName = "${APP_VERSION}_${env.BUILD_NUMBER}"
					bat "npm version ${APP_VERSION} --no-git-tag-version"
                }
            }
        }

        stage('Build') {
            steps {
				bat """
					@echo off
					set VITE_APP_VERSION=${APP_VERSION}
					
					echo Building version %VITE_APP_VERSION%...
					npm run build
					"""
            }
        }

        stage('Deploy to IIS') {
            when {
                allOf {
                    expression { env.CAN_DEPLOY == 'true' }
                    not { changeRequest() }
                }
            }
            steps {
                echo "Deploying branch '${env.BRANCH_NAME}' version ${env.APP_VERSION} to '${env.TARGET_ENV}'."

                withCredentials([usernamePassword(
                    credentialsId: 'iis-deployment-credentials',
                    usernameVariable: 'DEPLOY_USER',
                    passwordVariable: 'DEPLOY_PASS'
                )]) {
                    script {
                        def skipWebConfigFile = '-skip:objectName=filePath,absolutePath=".*\\\\web\\.config\\\\.*$"'
                        def skipConfigFile = '-skip:objectName=filePath,absolutePath=".*config.*"'
                        
                        bat """
                        "${params.MSDEPLOY}" ^
                          -verb:sync ^
                          -source:iisApp="%WORKSPACE%\\dist" ^
                          -dest:iisApp="${env.TARGET_IIS_APP_PATH}",computerName="https://${env.TARGET_IIS_SERVER}:${env.TARGET_WEB_DEPLOY_PORT}/msdeploy.axd?site=${env.TARGET_IIS_SITE}",userName="%DEPLOY_USER%",password="%DEPLOY_PASS%",authType="Basic" ^
                          -useChecksum ^
                          -enableRule:AppOffline ^
                          -retryAttempts:2 ^
                          -retryInterval:3000 ^
                          -allowUntrusted ^
                          ${skipWebConfigFile} ^
                          ${skipConfigFile}
                        """
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'dist/**', excludes: "**/${params.NPM_CONFIG_CACHE}/**", fingerprint: true, onlyIfSuccessful: true

			cleanWs(deleteDirs: true, disableDeferredWipeout: true, notFailBuild: true, patterns: [
				[pattern: '.git/**', type: 'EXCLUDE'],
				[pattern: ".npm-cache/**", type: 'EXCLUDE']
			])
        }
        success {
            script {
                if (env.CAN_DEPLOY == 'true') {
                    echo "Build and deployment completed successfully for environment '${env.TARGET_ENV}'."
                } else {
                    echo 'Build completed successfully. No deployment was performed.'
                }
            }
        }
        failure {
            echo 'Pipeline failed.'
        }
    }
}