# Practical 3: IBM Cloudant – Database Management and Retrieval Using Postman

## 1. Aim

To create a database and documents in IBM Cloudant and retrieve the stored documents using REST API requests through Postman with IBM Cloud IAM authentication.

## 2. Introduction

IBM Cloudant is a cloud-based NoSQL database service that stores information in JSON document format.

In this practical, a database was created using the IBM Cloudant dashboard. Documents were added to the database, and Postman was used to communicate with the Cloudant service through REST APIs.

IBM Cloud IAM authentication was used to generate an access token through a POST request. The generated token was then used as a Bearer token in a GET request to retrieve the documents stored in the Cloudant database.

## 3. Objectives

- To understand IBM Cloudant and NoSQL databases.
- To create a database using the IBM Cloudant dashboard.
- To create and store documents in a database.
- To understand IBM Cloud IAM authentication.
- To generate an IAM access token using an API key.
- To use POST and GET HTTP methods in Postman.
- To retrieve database documents using REST APIs.

## 4. Tools and Technologies Used

- IBM Cloud
- IBM Cloudant
- IBM Cloud IAM
- Postman
- REST API
- HTTP methods (POST and GET)
- JSON document format

## 5. Practical Procedure

### Part A: Creating a Database in IBM Cloudant

1. Logged in to the IBM Cloud platform.
2. Opened the IBM Cloudant service.
3. Launched the Cloudant dashboard.
4. Navigated to the database section.
5. Created a new database.
6. Opened the created database.
7. Created documents by entering the required document information in the Cloudant dashboard.
8. Verified that the documents were stored successfully.

### Part B: Generating an IAM Access Token Using Postman

1. Opened Postman.
2. Selected the POST HTTP method.
3. Entered the IBM Cloud IAM token endpoint:

   https://iam.cloud.ibm.com/identity/token

4. Opened the Body tab.
5. Selected x-www-form-urlencoded.
6. Entered the required parameter names and values:

| Key | Value |
|---|---|
| grant_type | urn:ibm:params:oauth:grant-type:apikey |
| apikey | IBM Cloud API key |
| response_type | cloud_iam |

7. Added any additional parameters required by the authentication configuration used in the practical.
8. Clicked Send.
9. Received an IAM authentication response containing an access token.

### Part C: Retrieving Documents Using Postman GET Request

1. Created a new request in Postman.
2. Selected GET as the HTTP method.
3. Entered the Cloudant service URL.
4. Extended the URL with the database name and the following endpoint:

   /DATABASE_NAME/_all_docs?include_docs=true

5. Opened the Authorization tab.
6. Selected Bearer Token.
7. Pasted the access token generated in the previous POST request.
8. Clicked Send.
9. Received the database documents in JSON response format.

### Part D: Understanding the API Requests

**POST Request – IAM Token Generation**

The POST request was used to exchange the IBM Cloud API key for an IAM access token.

**GET Request – Cloudant Document Retrieval**

The GET request was used to retrieve the documents stored in the selected Cloudant database.

The parameter include_docs=true ensured that the complete document contents were included in the response.

## 6. API Endpoints Used

### IAM Token Generation

HTTP Method: POST

Endpoint:

https://iam.cloud.ibm.com/identity/token

Body type: x-www-form-urlencoded

### Cloudant Document Retrieval

HTTP Method: GET

Endpoint:

https://YOUR-CLOUDANT-SERVICE-URL/DATABASE_NAME/_all_docs?include_docs=true

Authorization: Bearer Token

## 7. Input and Output

**Input:**
- IBM Cloud API key
- Cloudant service URL
- Database name
- IAM access token

**Output:**
- IAM access token response
- Retrieved database document information
- JSON response displayed in Postman

## 8. Result

Successfully created a database and documents using IBM Cloudant.

Successfully generated an IBM Cloud IAM access token using a POST request in Postman and retrieved the stored Cloudant documents using a GET request with Bearer Token authentication.

## 9. Conclusion

Through this practical, we learned how to create databases and documents using IBM Cloudant.

We also learned how to generate an IAM access token using IBM Cloud API credentials and how to use the generated token for authenticated REST API requests through Postman.

This practical provided hands-on experience with cloud-based NoSQL databases, IAM authentication, REST APIs, HTTP methods, and document retrieval.

## 10. References

- IBM Cloud: https://www.ibm.com/cloud
- IBM Cloudant Documentation: https://cloud.ibm.com/docs/Cloudant
- IBM IAM Documentation: https://cloud.ibm.com/docs/iam
- Postman: https://www.postman.com/
