/**
 * Extract IPv4 address from CIDR ntation.
 * 
 * @param {string} cidr - Valid CIDR notation that IPv4 address is to be extracted from.
 * @returns {string} IPv4 address extracted from inputted CIDR.
 */
export function getIpv4AddressFromCidr(cidr) {
    // Isolate and return IPv4 address from CIDR
    const slashLocation = cidr.indexOf("/");
    return cidr.substring(0, slashLocation);
}

/**
 * Extract prefix length from CIDR notation.
 * 
 * @param {string} cidr - Valid CIDR notation that prefix length is to be extracted from.
 * @returns {number} Prefix length extracted from inputted CIDR.
 */
export function getPrefixLengthFromCidr(cidr) {
    // Isolate and return prefix length from CIDR
    const slashLocation = cidr.indexOf("/");
    return parseInt(cidr.substring(slashLocation+1), 10);
}

/**
 * Convert CIDR to subnet mask.
 * 
 * @param {string} cidr - Valid CIDR notation that is to be converted into subnet mask format.
 * @returns {string} Subnet mask created from CIDR inputted.
 */
export function cidrToSubnetMask(cidr) {
    // Get IP address
    const ipAddress = getIpv4AddressFromCidr(cidr);

    // Get prefix length
    const prefixLength = getPrefixLengthFromCidr(cidr);

    // Create blank binary subnet mask octets that will be filled based on prefix length
    let octets = [
        "00000000",
        "00000000",
        "00000000",
        "00000000"
    ]

    // Calculate the number of bits that need to be replaced in full octets and remaining bits
    let fullOctets = Math.floor(prefixLength / 8);
    let remainingBits = prefixLength % 8;

    // Convert full octets to 1s
    for (let i = 0; i < fullOctets; i++) {
        octets[i] = "11111111";
    }

    // Convert remaining bits to 1s
    let bits = "00000000";
    for (let i = 0; i < remainingBits; i++) {
        bits = bits.substring(0, i) + "1" + bits.substring(i + 1);
    }
    bits.padEnd(8, "0");
    if (remainingBits > 0) octets[fullOctets] = bits;

    // Convert octets to binary subnet mask
    octets.forEach((e, i, a) => {
        a[i] = parseInt(e, 2);
    });

    // Put together and return decimal subnet mask
    return octets.join(".");
}

/**
 * Convert subnet mask to CIDR. 
 * 
 * @param {string} subnetMask - Valid subnet mask that is to be converted to CIDR prefix length.
 * @param {string} [ip] - Optional IP that is to be prepended to CIDR prefix length, returning proper CIDR notation.
 * @returns {string} CIDR created from subnet mask inputted.
 */
export function subnetMaskToCidr(subnetMask, ip) {
    // Split octets and convert to binary
    let octets = subnetMask.split(".");
    octets.forEach((e, i, a) => {
        a[i] = parseInt(e).toString(2);
    });

    // Count 1s
    let mergedBinaryOctets = "";
    octets.forEach((e, i, a) => {
        mergedBinaryOctets = mergedBinaryOctets.concat(e);
    });

    let prefixLength = 0;
    for (let i = 0; i < mergedBinaryOctets.length; i++) {
        if (mergedBinaryOctets.charAt(i) == "1") prefixLength++;
        else break;
    }

    // Return CIDR notation if IP provided, else return prefix length preceded by /
    if (ip) return ip + "/" + prefixLength;
    else return "/" + prefixLength;
}
