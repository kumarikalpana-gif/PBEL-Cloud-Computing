# Practical 3: IBM Cloudant – Database Management Using Postman

## Aim

To create a database and documents in IBM Cloudant and retrieve the stored documents using REST API requests through Postman with IBM Cloud IAM authentication.

## Learning Objectives

- To understand IBM Cloudant and NoSQL databases.
- To create a database and documents using the Cloudant dashboard.
- To generate an IBM Cloud IAM access token using an API key.
- To perform POST and GET requests using Postman.
- To retrieve stored database documents in JSON format.

## Tools Used

- IBM Cloud
- IBM Cloudant
- IBM Cloud IAM
- Postman
- REST API
- JSON

## 1. Creating a Database in IBM Cloudant

The IBM Cloudant service was opened through the IBM Cloud dashboard. A new database was created, and documents were added through the Cloudant dashboard.

The created database and stored documents were verified.

**Output:**

![IBM Cloudant database and documents](cloudant_database/database.png)

## 2. Generating an IAM Access Token Using Postman

A POST request was created in Postman to generate an IBM Cloud IAM access token using the IBM Cloud API key.

**Endpoint:**

```text
https://iam.cloud.ibm.com/identity/token
```

The request body was configured using `x-www-form-urlencoded` with the following parameters:

| Key | Value |
|---|---|
| grant_type | urn:ibm:params:oauth:grant-type:apikey |
| apikey | IBM Cloud API key |
| response_type | cloud_iam |

After sending the request, an IAM authentication response containing the access token was received.

**Output:**

![Postman POST request IAM token response](postman_POST_method/post_method_output.png)

## 3. Retrieving Cloudant Documents Using GET Request

A GET request was created in Postman to retrieve the documents stored in the Cloudant database.

**Endpoint format:**

```text
https://YOUR-CLOUDANT-SERVICE-URL/DATABASE_NAME/_all_docs?include_docs=true
```

The request was configured with the following settings:

- HTTP method: GET
- Authorization: Bearer Token
- Token: IAM access token generated in the previous step
- Query parameter: `include_docs=true`

After sending the request, the stored database documents were returned in JSON format.

**Complete JSON Response:**

![Cloudant GET request complete JSON response](postman_GET_method/output_complete_data.png)

**Retrieved Document Output:**

![Cloudant GET request retrieved document output](postman_GET_method/output_brief_data.png)

## 4. Understanding the API Requests

- **POST:** Used to exchange the IBM Cloud API key for an IAM access token.
- **GET:** Used to retrieve documents from the selected Cloudant database.
- **Bearer Token:** Used to authenticate the GET request.
- **include_docs=true:** Used to include the complete document contents in the response.

## Practical Outputs

The screenshots demonstrate:

- Database creation and document storage in IBM Cloudant.
- IAM access token generation using Postman.
- Retrieval of stored documents through a GET request.
- JSON responses returned by the Cloudant API.

## Result

Successfully created a database and stored documents in IBM Cloudant. Generated an IBM Cloud IAM access token using a POST request in Postman and retrieved the stored documents using a GET request with Bearer Token authentication.

## Conclusion

This practical provided hands-on experience with cloud-based NoSQL database management, IBM Cloud IAM authentication, REST API requests, and document retrieval using Postman.

## References

- [IBM Cloud](https://www.ibm.com/cloud)
- [IBM Cloudant Documentation](https://cloud.ibm.com/docs/Cloudant)
- [IBM IAM Documentation](https://cloud.ibm.com/docs/iam)
- [Postman](https://www.postman.com/)