# Practical 6: IBM watsonx Orchestrate – Creating a Conversational Chatbot

## Aim

To create and configure a conversational chatbot using IBM watsonx Orchestrate Assistant Builder by defining questions, responses, conversation steps, and conditional logic.

## Learning Objectives

- To understand IBM watsonx Orchestrate and its Assistant Builder.
- To create and configure a conversational assistant.
- To define welcome messages and customer questions.
- To configure predefined response options.
- To implement conditions based on customer selections.
- To preview and test the chatbot conversation.

## Tools Used

- IBM watsonx Orchestrate
- AI Assistant Builder
- IBM Cloud
- Web Browser

## 1. Opening IBM watsonx Orchestrate

IBM watsonx Orchestrate was accessed through its dashboard. The AI Assistant Builder was used to create and configure a conversational chatbot.

An assistant named `saathi` was created for an online shopping scenario.

## 2. Creating the Chatbot Conversation

The initial conversation was configured by adding a welcome message.

The assistant greeted the customer and asked whether they would like to browse products. The conversation was designed to continue according to the customer's response.

## 3. Configuring Questions and Response Options

Predefined response options were added to allow customers to select their preferred product category.

The following options were configured:

- Electronics
- Fashion & Apparel
- Home & Kitchen
- Today's Deal

These options enabled customers to interact with the chatbot by selecting from the available categories.

**Output:**

![Chatbot preview with customer response options](screenshots/01-chatbot-preview.png)

## 4. Configuring Conditions and Conversation Steps

Conditions were added to control the chatbot's conversation flow based on the customer's selected response.

For example, when the customer selected **Electronics**, the assistant followed the corresponding conditional step.

Additional response options were configured under the Electronics category:

- Smartphones
- Laptops
- Headphones

Similar category-based conversation steps were configured to guide the customer through the chatbot.

**Output:**

![Conditional conversation steps in IBM watsonx Orchestrate](screenshots/03-conditional-steps.png)

## 5. Previewing and Testing the Chatbot

The chatbot was previewed and tested in a webpage to verify the configured conversation.

The assistant displayed the welcome message and product categories. When the customer selected Electronics, the chatbot presented the related product choices.

This helped verify the chatbot's responses and conditional conversation flow.

**Output:**

![Chatbot running in a webpage](screenshots/02-chatbot-in-webpage.png)

## Practical Outputs

The screenshots demonstrate the chatbot preview, response options, conditional conversation steps, and chatbot interface running in a webpage.

## Result

Successfully created and tested a conversational chatbot named `saathi` using IBM watsonx Orchestrate Assistant Builder. Configured welcome messages, customer response options, conversation steps, and conditional logic for an online shopping scenario.

## Conclusion

This practical provided hands-on experience with IBM watsonx Orchestrate Assistant Builder and demonstrated how conversational chatbots can be configured using questions, predefined responses, and conditional conversation steps.

## References

- [IBM watsonx Orchestrate Documentation](https://www.ibm.com/docs/en/watsonx/watson-orchestrate)
- [IBM watsonx Orchestrate](https://www.ibm.com/products/watsonx-orchestrate)