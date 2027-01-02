# My Learning Journey – PBEL Cloud Computing Internship

## About This Repository

This repository contains the practical work and learning I completed during my PBEL Cloud Computing Internship.

Throughout these practicals, I explored different cloud computing services and tools, including IBM Cloud services, Docker, Minikube, and watsonx Orchestrate. I followed the practical activities, tried the commands and configurations, observed the outputs, and documented my progress with screenshots.

The purpose of this repository is to keep a record of what I learned, what I practised, and the outcomes of each practical.

## What I Learned During the Internship

The internship covered six practical areas, progressing from cloud-based AI services to database management, containerization, cloud registry operations, and chatbot development.

| Practical | Topic | Key Learning |
|---|---|---|
| 1 | IBM Watson Text-to-Speech | Learned how cloud AI converts written text into spoken audio through APIs. |
| 2 | IBM Watson Speech-to-Text | Explored speech recognition and conversion of audio into written text. |
| 3 | IBM Cloudant with Postman | Learned database creation, IAM authentication, and retrieving documents using REST APIs. |
| 4 | Docker and Containerization | Understood Docker images, containers, Dockerfiles, and Docker Hub operations. |
| 5 | IBM Cloud CLI and Container Registry | Explored IBM Cloud CLI, plugins, namespaces, and pushing Docker images to IBM Container Registry. |
| 6 | IBM watsonx Orchestrate | Learned to configure a conversational chatbot using questions, responses, and conditional logic. |

---

## Practical 1 – IBM Watson Text-to-Speech

In this practical, I worked with the IBM Watson Text-to-Speech service to understand how written text can be converted into speech.

### What I learned

- How to access the Text-to-Speech service through IBM Cloud.
- How to work with service credentials and an API endpoint.
- How to send a POST request using cURL in Git Bash.
- How to provide text as JSON input.
- How to generate and save the speech output as a WAV audio file.

### Practical outcome

I successfully generated an audio file from written text using the Text-to-Speech service.

**Files:** `text-to-speech/text_to_speech.sh` and `text-to-speech/text2speech.wav`

### Screenshots

![IBM Watson Text-to-Speech Service](screenshots/01-ibm-text-to-speech-service.png)

![Text-to-Speech Git Bash Output](screenshots/02-text-to-speech-gitbash-output.png)

---

## Practical 2 – IBM Watson Speech-to-Text

In this practical, I explored the IBM Watson Speech-to-Text service and learned how audio can be converted into written text.

### What I learned

- How to access the Speech-to-Text service on IBM Cloud.
- How to use the service credentials and endpoint.
- How to send an audio file through a cURL request using Git Bash.
- How to receive the recognized speech in JSON format.
- How to save the recognized text in a separate file.

### Practical outcome

I used an audio file as input and received its recognized text from the Speech-to-Text service.

**Files:** `speech-to-text/speech_to_text.sh` and `speech-to-text/recognized-text.txt`

### Screenshots

![IBM Watson Speech-to-Text Service](screenshots/03-ibm-speech-to-text-service.png)

![Recognized Text Output](screenshots/04-recognized-text.png)

---

## Practical 3 – IBM Cloudant Database and REST API Operations

In this practical, I worked with IBM Cloudant, a cloud-based database service. I learned how to create a database, work with documents, and retrieve database information using Postman.

### What I learned

- How to create a Cloudant database through the IBM Cloud dashboard.
- How to work with database documents.
- How to generate an IAM access token using a POST request in Postman.
- How to use the access token as a Bearer Token for authentication.
- How to retrieve documents using a GET request and the `_all_docs` endpoint.
- How to view the returned database information in JSON format.

### Practical outcome

I created a Cloudant database, worked with its documents, and retrieved the stored information using Postman.

**Detailed documentation:** [Practical 3 – Cloudant](cloudant/README.md)

### Screenshots

![Cloudant Database](cloudant/cloudant_database/database.png)

![Postman POST Request Output](cloudant/postman_POST_method/post_method_output.png)

![Postman GET Complete Data Output](cloudant/postman_GET_method/output_complete_data.png)

![Postman GET Brief Data Output](cloudant/postman_GET_method/output_brief_data.png)

---

## Practical 4 – Docker Basics and Container Management

In this practical, I learned the basics of Docker and how to package an application into a container. I used a simple Node.js and Express application to understand the process of building and running Docker containers.

### What I learned

- Basic concepts of Docker, images, and containers.
- How to create a simple Node.js application using Express.
- How to write a Dockerfile.
- How to build a Docker image.
- How to run and manage containers.
- How to tag, push, and pull images using Docker Hub.
- Basic introduction to Minikube and kubectl.

### Practical outcome

I built a Docker image for my application, ran a container, and practised uploading and downloading images through Docker Hub. I also explored Minikube and kubectl commands to become familiar with Kubernetes-related tools.

**Detailed documentation:** [Practical 4 – Docker](docker/README.md)

### Screenshots

![Docker Image Build](docker/screenshots/02-docker-image-build.png)

![Docker Container Running](docker/screenshots/03-docker-container-running.png)

![Docker Hub Push](docker/screenshots/07-docker-hub-push.png)

![Minikube Status](docker/screenshots/10-minikube-status.png)

---

## Practical 5 – IBM Cloud CLI and Container Registry

In this practical, I explored the IBM Cloud Command Line Interface (CLI) and learned how to interact with IBM Cloud services through terminal commands.

### What I learned

- How to install and log in to IBM Cloud CLI.
- How to install and use CLI plugins.
- How to check the installed Code Engine plugin and explore its commands.
- How to install the Container Registry plugin.
- How to log in to IBM Container Registry.
- How to create and view a container registry namespace.
- How to tag and push a Docker image to IBM Container Registry.

### Practical outcome

I used IBM Cloud CLI to access cloud services, manage a container registry namespace, and push a Docker image to IBM Container Registry.

**Detailed documentation:** [Practical 5 – IBM Cloud CLI](ibm-cloud-cli/README.md)

### Screenshots

![IBM Cloud CLI Login](ibm-cloud-cli/screenshots/01-ibmcloud-login.png)

![Container Registry Plugin](ibm-cloud-cli/screenshots/03-container-registry-plugin.png)

![Docker Image Push](ibm-cloud-cli/screenshots/04-docker-image-push.png)

![Container Registry Namespace](ibm-cloud-cli/screenshots/05-container-registry-namespace-dashboard.png)

![Container Registry Images](ibm-cloud-cli/screenshots/07-container-registry-images-dashboard.png)

---

## Practical 6 – IBM watsonx Orchestrate: Creating a Conversational Chatbot

In this practical, I explored IBM watsonx Orchestrate and created a simple chatbot for an online shopping scenario.

The chatbot was designed to welcome users, display shopping categories, and show different options based on the category selected.

### What I learned

- How to create and configure an assistant.
- How to add a welcome message.
- How to provide selectable response options.
- How to create conditional conversation steps.
- How to guide users through different shopping categories.
- How to preview and test the chatbot.

### Practical outcome

I created a shopping chatbot named **Saathi** with category selection and conditional conversation flow. I also tested the chatbot in its preview and webpage views.

**Detailed documentation:** [Practical 6 – watsonx Orchestrate](watsonx-orchestrate/README.md)

### Screenshots

![Chatbot Preview](watsonx-orchestrate/screenshots/01-chatbot-preview.png)

![Chatbot in Webpage](watsonx-orchestrate/screenshots/02-chatbot-in-webpage.png)

![Conditional Conversation Steps](watsonx-orchestrate/screenshots/03-conditional-steps.png)

---

## Skills and Tools I Practised

| Area | Tools / Concepts |
|---|---|
| Text and Speech Services | IBM Watson Text-to-Speech, Speech-to-Text |
| Cloud Database | IBM Cloudant |
| API Testing | Postman, REST API, GET and POST requests |
| Command Line | Git Bash, IBM Cloud CLI |
| Containerization | Docker, Docker Hub |
| Container Orchestration Introduction | Minikube, kubectl |
| Conversational AI | IBM watsonx Orchestrate |

## Repository Structure

```text
Cloud Computing Practicals/
│
├── cloudant/
│   ├── cloudant_database/
│   ├── cloudant_service_credentials/
│   ├── postman_GET_method/
│   ├── postman_POST_method/
│   └── README.md
│
├── docker/
│   ├── screenshots/
│   ├── app.js
│   ├── dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
├── ibm-cloud-cli/
│   ├── screenshots/
│   └── README.md
│
├── screenshots/
│   ├── 01-ibm-text-to-speech-service.png
│   ├── 02-text-to-speech-gitbash-output.png
│   ├── 03-ibm-speech-to-text-service.png
│   └── 04-recognized-text.png
│
├── speech-to-text/
│   ├── input/
│   ├── recognized-text.txt
│   └── speech_to_text.sh
│
├── text-to-speech/
│   ├── text_to_speech.sh
│   └── text2speech.wav
│
├── watsonx-orchestrate/
│   ├── screenshots/
│   └── README.md
│
├── .env.example
├── .gitignore
└── README.md
```

## My Overall Learning Experience

Through these practicals, I got the opportunity to work with different cloud computing services and tools instead of only learning about them theoretically.

I learned how to use cloud-based speech services, work with a database, send API requests through Postman, build and manage Docker containers, use IBM Cloud CLI, and create a chatbot using watsonx Orchestrate.

These activities helped me become more comfortable with command-line tools, cloud services, API requests, containerization, and basic chatbot development.

I have documented the practical work, important commands, outputs, and screenshots in this repository so that I can refer to them again and continue learning.

## Note on Security

API keys, IAM tokens, passwords, and other sensitive credentials should never be shared publicly. The `.env.example` file is provided as a template; actual credentials should be kept private and excluded from Git commits.

---

**This repository is a record of my practical work and learning during the PBEL Cloud Computing Internship.**
