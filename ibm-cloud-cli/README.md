# Practical 5: IBM Cloud CLI – Building and Pushing Docker Images to IBM Cloud Container Registry

## Aim

To install and configure IBM Cloud CLI on Windows, use its plugins, build a Docker image, and push the image to IBM Cloud Container Registry.

## Learning Objectives

- To understand IBM Cloud CLI and its use.
- To install and configure IBM Cloud CLI on Windows.
- To install and use the Code Engine and Container Registry plugins.
- To build and manage Docker images.
- To create a namespace in IBM Cloud Container Registry.
- To tag and push a Docker image to IBM Cloud Container Registry.

## Tools Used

- IBM Cloud
- IBM Cloud CLI
- IBM Cloud Code Engine plugin
- IBM Cloud Container Registry plugin
- Docker Desktop
- Windows Terminal / PowerShell

## 1. Installing IBM Cloud CLI

IBM Cloud CLI was downloaded from the official IBM Cloud website and installed on Windows. The commands for this practical were executed in the terminal opened inside the `Docprac` working folder.

## 2. Logging in to IBM Cloud

The IBM Cloud account was accessed through the CLI using the following command:

```bash
ibmcloud login
```

After executing the command, the IBM Cloud account was authenticated successfully.

**Output:**

![IBM Cloud CLI login](screenshots/01-ibmcloud-login.png)

## 3. Installing and Checking the Code Engine Plugin

The Code Engine plugin was installed using the IBM Cloud CLI. Its version and available commands were checked using the following commands:

```bash
ibmcloud plugin install code-engine
ibmcloud ce version
ibmcloud ce help
```

The plugin installation was completed, and the version and help information were displayed.

**Output:**

![Code Engine plugin installation](screenshots/02-code-engine-plugin-install.png)

## 4. Installing the Container Registry Plugin

The Container Registry plugin was installed to work with IBM Cloud Container Registry. Docker authentication was configured using the registry login command.

```bash
ibmcloud plugin install container-registry
ibmcloud cr login
```

**Output:**

![Container Registry plugin installation](screenshots/03-container-registry-plugin.png)

## 5. Building a Docker Image

The existing Docker project was built into an image named `ibm_cloud_prac`.

The following commands were executed to check the available images and build the new image:

```bash
docker images
docker build -t ibm_cloud_prac .
docker images
```

The Docker images command was used to verify that the image was created successfully.

## 6. Creating and Verifying a Container Registry Namespace

The available namespaces in IBM Cloud Container Registry were checked. A new namespace was then added and the namespace list was checked again.

```bash
ibmcloud cr namespaces
ibmcloud cr namespace-add catsy_ibm
ibmcloud cr namespaces
```

**Output:**

![Container Registry namespace dashboard](screenshots/05-container-registry-namespace-dashboard.png)

![Adding a Container Registry namespace](screenshots/08-container-registry-namespace-add.png)

## 7. Tagging the Docker Image

The locally created Docker image was tagged with its IBM Cloud Container Registry address.

```bash
docker tag ibm_cloud_prac au.icr.io/catsy_ibm/ibm_cloud_prac:latest
```

The tag identifies the registry region, namespace, image name and image version.

## 8. Pushing the Docker Image to IBM Cloud

The tagged Docker image was uploaded to IBM Cloud Container Registry using:

```bash
docker push au.icr.io/catsy_ibm/ibm_cloud_prac:latest
```

The image push operation was completed successfully.

**Output:**

![Docker image push to IBM Cloud Container Registry](screenshots/04-docker-image-push.png)

## 9. Verifying the Uploaded Image

The IBM Cloud Container Registry dashboard was opened to verify the repository and uploaded image.

The repository and image details were checked after the push operation.

**Repository:**

![IBM Cloud Container Registry repository dashboard](screenshots/06-container-registry-repository-dashboard.png)

**Uploaded Images:**

![IBM Cloud Container Registry images dashboard](screenshots/07-container-registry-images-dashboard.png)

## Practical Outputs

The screenshots demonstrate IBM Cloud CLI login, plugin installation, namespace creation, Docker image upload, and verification of the uploaded image in IBM Cloud Container Registry.

## Result

Successfully installed and configured IBM Cloud CLI, installed and used the Code Engine and Container Registry plugins, built a Docker image, created a registry namespace, and pushed the image to IBM Cloud Container Registry.

## Conclusion

This practical provided hands-on experience with IBM Cloud CLI, its plugins, Docker image management, and IBM Cloud Container Registry.

## References

- [IBM Cloud CLI Documentation](https://cloud.ibm.com/docs/cli)
- [IBM Cloud Code Engine Documentation](https://cloud.ibm.com/docs/codeengine)
- [IBM Cloud Container Registry Documentation](https://cloud.ibm.com/docs/Registry)