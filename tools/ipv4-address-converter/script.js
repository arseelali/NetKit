const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const outputContainer = document.getElementById("outputContainer");

    const octet1 = parseInt(document.getElementById("octet1").value, 10);
    const octet2 = parseInt(document.getElementById("octet2").value, 10);
    const octet3 = parseInt(document.getElementById("octet3").value, 10);
    const octet4 = parseInt(document.getElementById("octet4").value, 10);

    const bOctet1 = octet1.toString(2);
    const bOctet2 = octet2.toString(2);
    const bOctet3 = octet3.toString(2);
    const bOctet4 = octet4.toString(2);

    const bOctet1Padded = bOctet1.padStart(8, "0");
    const bOctet2Padded = bOctet2.padStart(8, "0");
    const bOctet3Padded = bOctet3.padStart(8, "0");
    const bOctet4Padded = bOctet4.padStart(8, "0");

    const decimalIpElement = document.getElementById("decimalIp");
    const binaryIpElement = document.getElementById("binaryIp");

    const decimalIp = `${octet1}.${octet2}.${octet3}.${octet4}`;
    const binaryIp = `${bOctet1Padded}.${bOctet2Padded}.${bOctet3Padded}.${bOctet4Padded}`;

    decimalIpElement.innerText = decimalIp;
    binaryIpElement.innerText = binaryIp;
    outputContainer.style.display = "block";
});