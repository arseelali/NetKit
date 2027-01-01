/**
 * Convert decimal IPv4 address to binary.
 * 
 * @param {string} ipv4Address - Valid decimal IPv4 address to be converted to binary.
 * @returns {string} Binary conversion of inputted decimal IPv4 address.
 */
export function ipv4ToBinary(ipv4Address) {
    // Split IPv4 address into octets
    let octets = ipv4Address.split(".");
    octets.forEach((e, i, a) => {
        a[i] = parseInt(e);
    });

    // Convert octets to binary
    octets.forEach((e, i, a) => {
        a[i] = e.toString(2).padStart(8, "0");
    });

    // Merge and return binary IPv4 address
    return octets.join(".");
}

/**
 * Convert binary IPv4 address to decimal.
 * 
 * @param {string} binaryAddress - Valid binary IPv4 address to be converted to decimal.
 * @returns {string} Decimal conversion of inputted binary IPv4 address.
 */
export function binaryToIpv4(binaryAddress) {
    // Split binary into octets
    let octets = binaryAddress.split(".");
    octets.forEach((e, i, a) => {
        a[i] = parseInt(e, 2);
    });

    // Merge and return decimal IPv4 address
    return octets.join(".");
}