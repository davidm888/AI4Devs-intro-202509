
You are an expert in web development.
I need you to create a web page for me that contains the following structure:
1. Title “Reverse String”
2. Below the title, an input field with a placeholder “enter the text to reverse”
3. Below the input field, a button with the text “Reverse” and a reload icon
4. Below the reverse button, a label showing the result of the string reversal operation
5. Below the result label, a button that allows me to copy the text to the clipboard

The functional requirements are as follows:
1. It must be possible to enter any type of text in the input field
2. When clicking on the reverse button, the text written in the input field must be taken and the order reversed. Example: if I enter “David Montoya,” I expect the result in the label to be “ayotnoM divaD.”
3. The Copy button must allow the resulting text to be copied to my computer's clipboard.

For this task, you can use the following files as context:

1. index.html
2. script.js

Where index.html has the following content:
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reverse String</title>    
</head>
<body>
<script src="script.js"></script>
</body>
</html>


#########################################################################################

I have two improvements to make:

1. You can reverse the order of the label and icon on the “Reverse” button, putting the label first and then the icon.

2. You can rename the “Copy to clipboard” button to just “Copy” and include the copy icon to the right of the label. 