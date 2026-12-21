# IBM Cloud Speech Services – Text-to-Speech and Speech-to-Text

## Project Overview

This project was developed as part of the Project-Based Learning (PBL) course on Cloud Computing.

The practical work demonstrates two AI-powered speech services provided by IBM Cloud:

1. **Text-to-Speech (TTS):** Converts written text into spoken audio.
2. **Speech-to-Text (STT):** Converts spoken audio into written text.

The services were accessed using IBM Cloud API credentials and REST API requests through the Git Bash terminal using cURL commands.

No Python programming was used in these practicals.

## Objectives

- To understand the use of cloud-based AI services.
- To explore IBM Watson Text-to-Speech.
- To explore IBM Watson Speech-to-Text.
- To understand API keys, service URLs, and REST API requests.
- To convert text into audio using a cloud service.
- To convert audio into text using a cloud service.
- To execute cloud service requests through Git Bash.

## Technologies Used

- IBM Cloud
- IBM Watson Text-to-Speech
- IBM Watson Speech-to-Text
- REST APIs
- cURL
- Git Bash
- GitHub

## Practical 1: Text-to-Speech

### Aim
To convert written text into an audio file using IBM Cloud Text-to-Speech.

### Description
The IBM Cloud Text-to-Speech service was used to convert a written English paragraph into spoken audio.

### Procedure
1. Logged in to the IBM Cloud platform.
2. Opened the Text-to-Speech service.
3. Retrieved the service API credentials and endpoint URL.
4. Prepared a cURL POST request.
5. Specified the input text in JSON format.
6. Executed the request using Git Bash.
7. Received the generated audio and saved it as a WAV file.

### Input
A written English paragraph.

### Output
An audio file in WAV format.

![TEXT 2 SPEECH](screenshots/02-text-to-speech-gitbash-output.png)

### Source Code
Refer to `text-to-speech/text_to_speech.sh`.

## Practical 2: Speech-to-Text

### Aim
To convert an audio file into written text using IBM Cloud Speech-to-Text.

### Description
The IBM Cloud Speech-to-Text service was used to recognize spoken words from an audio file and return the recognized text in JSON format.

### Procedure
1. Logged in to the IBM Cloud platform.
2. Opened the Speech-to-Text service.
3. Retrieved the service API credentials and endpoint URL.
4. Selected an audio file in FLAC format.
5. Prepared a cURL POST request.
6. Specified the audio file as binary input.
7. Executed the request using Git Bash.
8. Received the recognized speech as text in JSON format.

### Input
An audio file in FLAC format.

### Output
Recognized text returned in JSON format.

![SPEECH 2 TEXT](screenshots/04-recognized-text.png)

### Source Code
Refer to `speech-to-text/speech_to_text.sh`.

## Results

**Practical 1:** Successfully demonstrated the conversion of written text into spoken audio using IBM Cloud Text-to-Speech.

**Practical 2:** Successfully demonstrated the conversion of spoken audio into written text using IBM Cloud Speech-to-Text.

## Conclusion

Through these practicals, we learned how cloud computing provides access to AI-powered services through APIs.

IBM Cloud Text-to-Speech demonstrated speech synthesis, while IBM Cloud Speech-to-Text demonstrated speech recognition.

We also gained practical experience with API authentication, service endpoints, cURL commands, Git Bash, and cloud-based service integration.

## Security Note

API keys and private service credentials are not included in this repository. Users must configure their own IBM Cloud service credentials locally before executing the scripts.

## References

- IBM Cloud: https://www.ibm.com/cloud
- IBM Text-to-Speech Documentation: https://cloud.ibm.com/docs/text-to-speech
- IBM Speech-to-Text Documentation: https://cloud.ibm.com/docs/speech-to-text
- GitHub: https://github.com/



---

# Practical 3: IBM Cloudant – Database Management Using Postman

## Aim

To create a database and documents using IBM Cloudant and retrieve stored documents using Postman.

## Description

In this practical, a database and documents were created using the IBM Cloudant dashboard. Postman was used to generate an IAM access token through a POST request and retrieve the stored documents through a GET request using Bearer Token authentication.

## Tools Used

- IBM Cloud
- IBM Cloudant
- IBM Cloud IAM
- Postman
- REST API

## Procedure

1. Created a database using the IBM Cloudant dashboard.
2. Added documents to the database.
3. Generated an IAM access token using a POST request in Postman.
4. Used the IBM Cloud API key and required form parameters.
5. Copied the generated access token.
6. Created a GET request using the Cloudant database URL.
7. Selected Bearer Token authentication.
8. Pasted the generated access token.
9. Retrieved the database documents using `_all_docs?include_docs=true`.

## Result

Successfully created a database and documents and retrieved the stored documents using IBM Cloudant REST APIs through Postman.

1. Database Created in IBM Cloudant

![Cloudant Database](cloudant/cloudant_database/database.png)

2. IAM Access Token Generation Using Postman (POST Request)

![POST method](cloudant/postman_POST_method/post_method_output.png)

3. Retrieving Cloudant Documents Using Postman (GET Request)

![GET method](cloudant/postman_GET_method/output_complete_data.png)

![GET method](cloudant/postman_GET_method/output_brief_data.png)


## Conclusion

Learned cloud database management, IAM authentication, REST API requests, and document retrieval using IBM Cloudant and Postman.

**Detailed documentation:** See `cloudant/README.md`.
