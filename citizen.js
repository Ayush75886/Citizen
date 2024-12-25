let baseNumber = 1111;

let resolutions=[
    "(complete) प्रिय उपभोक्ता, आपकी शिकायत सफलतापूर्वक प्राप्त हो गई है। हमारी टीम आपकी समस्या पर शीघ्र कार्रवाई करेगी। धन्यवाद!",
    "(complete) प्रिय उपभोक्ता, आपकी शिकायत पर समीक्षा की जा रही है। हम इसे जल्द से जल्द हल करने की प्रक्रिया में हैं। आपकी सहनशीलता के लिए धन्यवाद!",
    "(complete) प्रिय उपभोक्ता, आपकी शिकायत पर कार्यवाही शुरू कर दी गई है और यह प्रक्रिया में है। हम इसे शीघ्र ही हल करने का प्रयास कर रहे हैं। धन्यवाद!",
    "(complete) प्रिय उपभोक्ता, आपकी शिकायत को आगे बढ़ाने के लिए हमें कुछ अतिरिक्त जानकारी की आवश्यकता है। कृपया हमारे साथ शीघ्र संपर्क करें। धन्यवाद!",
    "(complete) प्रिय उपभोक्ता, आपकी शिकायत का समाधान लगभग कर दिया गया है। हम आपके धैर्य और सहयोग के लिए आभारी हैं। धन्यवाद!",
    "(complete) प्रिय उपभोक्ता, आपकी शिकायत का निवारण कर दिया गया है। यदि आपकी कोई और समस्या या सवाल हो, तो कृपया हमसे संपर्क करें। धन्यवाद!",
    "प्रिय उपभोक्ता, आपकी शिकायत का बंद कर दिया गया है। आपकी प्रतिक्रिया हमारे लिए मूल्यवान है। कृपया हमारी सेवाओं में सुधार कर सकें। धन्यवाद!",
    "(in progress) अभी आपकी शिकायत पर कार्यवाही होनी बाकी है कृपया कुछ दिन बाद दोबारा चेक करें"
]
// Common function to handle display logic after search
function handleSearchResult(inputID, resolution) {
    document.getElementById("result-id").textContent = inputID;
    // Hide the search bar and button
    document.getElementById("mainDiv").style.display = 'none';
    document.getElementById("result").style.display = 'block';
    document.getElementById("response").style.display = 'block';
    document.getElementById("result").textContent = resolution;
}

// Function to handle search
function searchID() {
    let searchBar = document.getElementById("searchBar");
    let inputID = searchBar.value.trim();  // trim spaces from both ends

    // Extract the number part from the ID
    let inputNumber = parseInt(inputID.slice(1));

    // Check if the ID is one of the special cases
    if (inputNumber >= 1118 && inputNumber <= 1122) {
        handleSearchResult(inputID, resolutions[7]);
    } else {
        // Calculate the index in the resolutions array
        let index = inputNumber - baseNumber;
        
        // Check if the index is valid and within the range
        if (index >= 0 && index < resolutions.length && resolutions[index] !== undefined) {
            // If the ID is valid, call the common function
            handleSearchResult(inputID, resolutions[index]);
        } else {
            // If the ID is invalid, display the error message
            document.getElementById("result").textContent = `Error: No data available for ID ${inputID}`;
        }
    }
}

// Common function to handle form submission logic
function handleFormSubmission(add) {
    document.getElementById('mainDiv').style.display = 'none';
    document.getElementById('messageDiv').style.display = 'block';
document.getElementById('messageDiv2').style.display = 'block';
    // Generate a complaint ID and display it in the message
    let num = 1111;
    let word = "S";
    let id = `${word}${num + add}`;
    document.getElementById("ID").innerHTML = id;
}

document.getElementById('complaintForm').addEventListener('submit', function (event) {
    event.preventDefault();  // Prevent the form from submitting

    // Get form values and normalize input (trim spaces and convert to lowercase)
    var block = document.getElementById('block').value.trim().toLowerCase();  // Normalize case and trim spaces
    var name = document.getElementById('name').value.trim().toLowerCase();    // Normalize case and trim spaces
    var number = document.getElementById('number').value.trim();
    var department = document.getElementById('department').value.trim().toLowerCase();  // Normalize case and trim spaces
    var complaint = document.getElementById('complaint').value.trim();

    // Using if-else for validation
    if (block === "sadari_khedi" && name === "ashok kumar" && number === "9876543210" && department === "public_works" && complaint !== "") {
        handleFormSubmission(0);
    } else if (block === "sulphurkheda" && department === "corporation" && name === "pankaj mishra" && number === "9876543211" && complaint !== "") {
        handleFormSubmission(1);
    } else if (block === "punarwas" && department === "water" && name === "arun singh" && number === "9876543212" && complaint !== "") {
        handleFormSubmission(2);
    } else if (block === "baliyakhedi" && department === "electricity" && name === "sunil verma" && number === "9876543213" && complaint !== "") {
        handleFormSubmission(3);
    } else if (block === "nanota" && department === "education" && name === "neetu agrawal" && number === "9876543214" && complaint !== "") {
        handleFormSubmission(4);
    } else if (block === "deoband" && department === "health" && name === "dr. resh chaurasia" && number === "9876543215" && complaint !== "") {
        handleFormSubmission(5);
    } else if (block === "rampur" && department === "public_works" && name === "rajesh yadav" && number === "9876543216" && complaint !== "") {
        handleFormSubmission(6);
    } else if (block === "nagal" && department === "transport" && name === "ashwini kumar" && number === "9876543217" && complaint !== "") {
        handleFormSubmission(7);
    } else if (block === "nukud" && department === "social_welfare" && name === "ritu gupta" && number === "9876543218" && complaint !== "") {
        handleFormSubmission(8);
    } else if (block === "sarsawa" && department === "corporation" && name === "santosh goyal" && number === "9876543219" && complaint !== "") {
        handleFormSubmission(9);
    } else if (block === "gangoh" && department === "women_child_development" && name === "ritu gupta" && number === "9876543220" && complaint !== "") {
        handleFormSubmission(10);
    } else if (block === "behat" && department === "labor" && name === "mohit verma" && number === "9876543221" && complaint !== "") {
        handleFormSubmission(11);
    } else {
        // If any condition doesn't match, show an alert message
        alert("कृपया सभी विवरण सही से भरें।");
    }
});