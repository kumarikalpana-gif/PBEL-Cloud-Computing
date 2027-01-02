# Cloud Computing – IBM Sponsored PBL Internship

## Project Overview

This repository contains the practical work completed as part of the **Project-Based Learning (PBL) course on Cloud Computing**, sponsored by IBM in association with NASSCOM.

The course provided hands-on exposure to cloud computing concepts, IBM Cloud services, AI-powered applications, containerization, cloud databases, and conversational AI.

Through these practicals, we explored different IBM Cloud services and tools, performed API-based operations, managed Docker images, and created a conversational chatbot using IBM watsonx Orchestrate.

The repository documents the practical exercises, commands, configurations, screenshots, and outputs obtained during the learning process.

## Learning Objectives

- To understand cloud computing and its practical applications.
- To explore IBM Cloud services and cloud-based AI tools.
- To understand REST APIs, authentication, and cloud service integration.
- To work with IBM Watson Text-to-Speech and Speech-to-Text services.
- To create and manage databases using IBM Cloudant.
- To understand Docker image creation, container management, and Docker Hub.
- To explore IBM Cloud CLI and IBM Cloud Container Registry.
- To create a conversational chatbot using IBM watsonx Orchestrate.
- To gain practical experience with cloud platforms and their tools.

## Technologies and Tools Used

- IBM Cloud
- IBM Watson Text-to-Speech
- IBM Watson Speech-to-Text
- IBM Cloudant
- IBM Cloud IAM
- IBM watsonx Orchestrate
- IBM Cloud CLI
- IBM Code Engine plugin
- IBM Cloud Container Registry
- Docker and Docker Hub
- Node.js and Express.js
- Postman
- REST APIs and cURL
- Git Bash
- PowerShell
- Git and GitHub

## Practical Work

The following practicals were completed during the course.

### Practical 1: IBM Watson Text-to-Speech

**Aim:** To convert written text into spoken audio using IBM Cloud Text-to-Speech.

**Work Performed:**
- Explored the IBM Watson Text-to-Speech service.
- Retrieved the service API credentials and endpoint URL.
- Prepared and executed a cURL POST request using Git Bash.
- Converted written English text into a WAV audio file.

**Output:** Generated audio file (`text2speech.wav`).

**Screenshots:**

![IBM Text-to-Speech service](screenshots/01-ibm-text-to-speech-service.png)

![Text-to-Speech output using Git Bash](screenshots/02-text-to-speech-gitbash-output.png)

**Source Files:** `text-to-speech/`

---

### Practical 2: IBM Watson Speech-to-Text

**Aim:** To convert spoken audio into written text using IBM Cloud Speech-to-Text.

**Work Performed:**
- Explored the IBM Watson Speech-to-Text service.
- Retrieved the service API credentials and endpoint URL.
- Selected an audio file in FLAC format.
- Executed a cURL POST request using Git Bash.
- Retrieved the recognized speech in JSON format.

**Output:** Recognized text returned by the Speech-to-Text service.

**Screenshots:**

![IBM Speech-to-Text service](screenshots/03-ibm-speech-to-text-service.png)

![Recognized speech output](screenshots/04-recognized-text.png)

**Source Files:** `speech-to-text/`

---

### Practical 3: IBM Cloudant – Database Management Using Postman

**Aim:** To create a database and documents in IBM Cloudant and retrieve stored documents using Postman.

**Work Performed:**
- Created a database and documents using the IBM Cloudant dashboard.
- Generated an IAM access token using a POST request in Postman.
- Configured authentication using the generated Bearer Token.
- Executed a GET request to retrieve database documents.
- Retrieved document information in JSON format.

**Output:** Successfully created a Cloudant database and retrieved its stored documents through REST API requests.

**Important Screenshots:**

![IBM Cloudant database](cloudant/cloudant_database/database.png)

![IAM token generation using Postman](cloudant/postman_POST_method/post_method_output.png)

![Cloudant GET request complete response](cloudant/postman_GET_method/output_complete_data.png)

**Detailed Documentation:** [Practical 3 – IBM Cloudant](cloudant/README.md)

---

### Practical 4: Docker – Containerization of a Node.js Application

**Aim:** To containerize a Node.js application using Docker and explore Docker image and container management.

**Work Performed:**
- Created a Node.js application using Express.js.
- Prepared a Dockerfile to define the application environment.
- Built a Docker image locally.
- Created and managed Docker containers.
- Explored Docker image and container management commands.
- Created a Docker Hub repository.
- Tagged, pushed, and pulled Docker images.
- Explored Minikube installation and status and checked the kubectl client version.

**Output:** Successfully built and managed a Docker image, ran a container, and pushed and pulled the image through Docker Hub.

**Important Screenshots:**

![Docker image build](docker/screenshots/02-docker-image-build.png)

![Docker container running](docker/screenshots/03-docker-container-running.png)

![Docker Hub image push](docker/screenshots/07-docker-hub-push.png)

![Minikube status](docker/screenshots/10-minikube-status.png)

**Detailed Documentation:** [Practical 4 – Docker](docker/README.md)

---

### Practical 5: IBM Cloud CLI – Building and Pushing Docker Images to IBM Cloud Container Registry

**Aim:** To use IBM Cloud CLI and its plugins to build a Docker image and push it to IBM Cloud Container Registry.

**Work Performed:**
- Downloaded and installed IBM Cloud CLI on Windows.
- Logged in to the IBM Cloud account.
- Installed and checked the Code Engine plugin.
- Installed the Container Registry plugin.
- Authenticated Docker with IBM Cloud Container Registry.
- Built a Docker image locally.
- Created and verified a Container Registry namespace.
- Tagged and pushed the Docker image to IBM Cloud Container Registry.
- Verified the uploaded repository and image through the IBM Cloud dashboard.

**Output:** Successfully built and pushed a Docker image to IBM Cloud Container Registry.

**Important Screenshots:**

![IBM Cloud CLI login](ibm-cloud-cli/screenshots/01-ibmcloud-login.png)

![Container Registry namespace](ibm-cloud-cli/screenshots/05-container-registry-namespace-dashboard.png)

![Docker image push to IBM Cloud Container Registry](ibm-cloud-cli/screenshots/04-docker-image-push.png)

![Container Registry images dashboard](ibm-cloud-cli/screenshots/07-container-registry-images-dashboard.png)

**Detailed Documentation:** [Practical 5 – IBM Cloud CLI](ibm-cloud-cli/README.md)

---

### Practical 6: IBM watsonx Orchestrate – Creating a Conversational Chatbot

**Aim:** To create and configure a conversational chatbot using IBM watsonx Orchestrate Assistant Builder.

**Work Performed:**
- Accessed IBM watsonx Orchestrate through its dashboard.
- Created a conversational assistant named `saathi`.
- Configured welcome messages and customer questions.
- Added predefined response options for product categories.
- Configured conditions based on customer selections.
- Created category-based conversation steps.
- Previewed and tested the chatbot in a webpage.

**Output:** Successfully created and tested a conversational chatbot for an online shopping scenario using predefined responses and conditional conversation steps.

**Important Screenshots:**

![Chatbot preview](watsonx-orchestrate/screenshots/01-chatbot-preview.png)

![Chatbot running in webpage](watsonx-orchestrate/screenshots/02-chatbot-in-webpage.png)

![Conditional conversation steps](watsonx-orchestrate/screenshots/03-conditional-steps.png)

**Detailed Documentation:** [Practical 6 – IBM watsonx Orchestrate](watsonx-orchestrate/README.md)

---

## Overall Learning Outcomes

Through these practical exercises, we gained hands-on experience in:

- Using cloud-based AI services for speech synthesis and speech recognition.
- Understanding API authentication, REST API requests, and service endpoints.
- Managing cloud databases and retrieving documents using IBM Cloudant.
- Creating Docker images and managing containers.
- Publishing and retrieving container images using Docker Hub.
- Working with IBM Cloud CLI and Container Registry.
- Understanding the use of cloud-based development and deployment tools.
- Designing conversational assistants using IBM watsonx Orchestrate.
- Implementing predefined responses and conditional conversation flows.

## Repository Structure

```text
Cloud Computing Practicals/
│
├── cloudant/
│   ├── cloudant_database/
│   ├── postman_POST_method/
│   ├── postman_GET_method/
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
│   └── speech-to_text.sh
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

## Conclusion

This PBL course provided practical exposure to different areas of cloud computing through IBM Cloud services and related technologies.

Starting with AI-powered speech services, the practical work progressed to cloud database management, Docker containerization, IBM Cloud CLI, container registry operations, and conversational chatbot development.

These exercises helped develop an understanding of how cloud platforms, APIs, containers, databases, and AI services can be used to build and manage cloud-based applications.

The repository serves as a record of the practical work, implementation steps, screenshots, and learning outcomes achieved during the course.

## Security Note

- API keys, IAM access tokens, passwords, and private credentials are not included in this repository.
- Users must configure their own IBM Cloud credentials before executing the relevant scripts or API requests.
- Screenshots and configuration files should be checked to ensure that sensitive information is not exposed.

## References

- [IBM Cloud](https://www.ibm.com/cloud)
- [IBM Watson Text-to-Speech](https://cloud.ibm.com/docs/text-to-speech)
- [IBM Watson Speech-to-Text](https://cloud.ibm.com/docs/speech-to-text)
- [IBM Cloudant](https://cloud.ibm.com/docs/Cloudant)
- [IBM Cloud CLI](https://cloud.ibm.com/docs/cli)
- [IBM Cloud Container Registry](https://cloud.ibm.com/docs/Registry)
- [IBM watsonx Orchestrate](https://www.ibm.com/products/watsonx-orchestrate)
- [Docker Documentation](https://docs.docker.com/)
- [Postman Documentation](https://learning.postman.com/)
- [GitHub](https://github.com/)