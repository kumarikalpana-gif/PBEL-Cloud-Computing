# Practical 4: Docker and Containerization

## Aim

To understand Docker containerization by creating a Node.js application, building and running Docker images and containers, sharing images through Docker Hub, and performing basic Minikube and Kubernetes CLI setup.

## Learning Objectives

- To understand Docker and containerization.
- To create a simple application using Node.js and Express.
- To build Docker images using a Dockerfile.
- To create and manage Docker containers.
- To upload and download images using Docker Hub.
- To understand the basic setup and verification of Minikube and kubectl.

## Tools and Technologies Used

- Docker Desktop
- Docker Hub
- Node.js 20
- npm
- Express.js
- Visual Studio Code
- Windows PowerShell
- Minikube
- kubectl

## 1. Node.js and Express Setup

A simple web application was created using Node.js and Express.

**Application file: `app.js`**

```javascript
const express = require('express');
const app = express();

app.get("/", (req, res) => {
    res.send("Hello docker");
});

app.listen(7001, () => {
    console.log("Hello, I'm Kalpana");
});
```

The following commands were executed in PowerShell:

```powershell
npm install express
npm install docker
node -v
npm -v
node app.js
```

The npm installation generated `node_modules`, `package.json`, and `package-lock.json`.

**Output:**

![Node.js and Express setup output](screenshots/01-nodejs-express-setup.png)

## 2. Creating the Dockerfile

A Dockerfile was created to define the environment and instructions for running the Node.js application inside a Docker container.

**Dockerfile: `dockerfile`**

```dockerfile
# Use Node.js base image
FROM node:20

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Expose application port
EXPOSE 7001

# Start the application
CMD ["node", "app.js"]
```

## 3. Building Docker Images

The Docker image was created using the following command:

```powershell
docker build -t kalpana_img .
```

The command builds an image using the Dockerfile in the current project directory.

**Output:**

![Docker image build output](screenshots/02-docker-image-build.png)

## 4. Creating and Managing Docker Containers

The application was executed inside a Docker container using:

```powershell
docker run -p 7001:7001 kalpana_img
```

Docker commands were also used to list, stop and remove containers and images during the practical.

**Output:**

![Docker container running](screenshots/03-docker-container-running.png)

## 5. Docker Hub Integration

A repository named `kalpana_pbel` was created on Docker Hub under the username `kumarikalpana5`.

**Tagging the image:**

```powershell
docker tag kalpana_img kumarikalpana5/kalpana_pbel
```

**Pushing the image:**

```powershell
docker push kumarikalpana5/kalpana_pbel
```

**Pulling the image:**

```powershell
docker pull kumarikalpana5/kalpana_pbel:latest
```

**Running the downloaded image:**

```powershell
docker run -d -p 7001:7001 docker pull kumarikalpana5/kalpana_img
```

These commands demonstrate sharing and retrieving Docker images through Docker Hub.

**Docker Hub Repository:**

![Docker Hub repository](screenshots/06-docker-hub-repository.png)

**Push Output:**

![Docker Hub push output](screenshots/07-docker-hub-push.png)

**Pull Output:**

![Docker Hub pull output](screenshots/08-docker-hub-pull.png)

## 6. Minikube and Kubernetes CLI Setup

Minikube was downloaded and installed using its official installation instructions. The system PATH was configured.

The following commands were used:

```powershell
minikube version
minikube start
minikube status
```

The kubectl client was verified using:

```powershell
kubectl version --client
kubectl version --client --output=yaml
```

These activities introduced local Kubernetes cluster setup and command-line verification.

**Minikube Status:**

![Minikube status output](screenshots/10-minikube-status.png)

**kubectl Version:**

![kubectl client version output](screenshots/11-kubectl-version.png)

## 7. Practical Outputs

Additional screenshots showing Docker image and container verification after Minikube setup are available in the `screenshots/` folder.

The practical evidence includes:

- Node.js and Express setup.
- Docker image creation.
- Docker container execution and management.
- Docker Hub repository and image operations.
- Minikube installation and cluster status.
- kubectl version verification.
- Additional Docker image and container verification.


## Result

Successfully created a Node.js application, built and executed Docker images and containers, performed image push and pull operations through Docker Hub, and completed basic Minikube and kubectl setup and verification.

## Conclusion

Through this practical, we gained hands-on experience with Docker containerization, Docker image creation, container management and Docker Hub integration. We also gained introductory knowledge of Minikube and Kubernetes command-line tools.

## References

- Docker Documentation: https://docs.docker.com/
- Docker Hub: https://hub.docker.com/
- Node.js: https://nodejs.org/
- Express.js: https://expressjs.com/
- Minikube: https://minikube.sigs.k8s.io/docs/
- Kubernetes: https://kubernetes.io/docs/







