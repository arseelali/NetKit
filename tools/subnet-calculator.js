import { getIpv4AddressFromCidr, getPrefixLengthFromCidr, cidrToSubnetMask } from "./cidr-and-subnet-mask-converter.js";

/**
 * Calculate network address from inputted IPv4 address and subnet mask.
 * 
 * @param {string} ipv4Address - Valid IPv4 address to calculate network address from.
 * @param {string} subnetMask - Valid subnet mask to calculate network address from.
 * @returns {string} Network address calculated from inputted IPv4 address and subnet mask. 
 */
export function calculateNetworkAddress(ipv4Address, subnetMask) {
    // Create octet lists from IPv4 address and subnet mask
    let ipv4AddressOctets = ipv4Address.split(".");
    let subnetMaskOctets = subnetMask.split(".");

    // Calculate network address by performing bitwise AND on each octet
    let networkAddressOctets = [];
    ipv4AddressOctets.forEach((e, i, a) => {
        networkAddressOctets.push(e&subnetMaskOctets[i]);
    });

    // Merge and return complete network address
    return networkAddressOctets.join(".");
}

/**
 * Calculate broadcast address from inputted IPv4 address and subnet mask.
 * 
 * @param {string} ipv4Address - Valid IPv4 address to calculate broadcast address from.
 * @param {string} subnetMask - Valid subnet mask to calculate broadcast address from.
 * @returns {string} Broadcast address calculated from inputted IPv4 address and subnet mask.
 */
export function calculateBroadcastAddress(ipv4Address, subnetMask) {
    // Create octet lists from IPv4 address and subnet mask
    let ipv4AddressOctets = ipv4Address.split(".");
    let subnetMaskOctets = subnetMask.split(".");

    // Create wildcard mask octet list
    let wildcardMaskOctets = [];
    subnetMaskOctets.forEach((e, i, a) => { wildcardMaskOctets.push(255 - e); });

    // Calculate broadcast address by performing bitwise OR on each IPv4 address and wildcard mask octet
    let broadcastAddressOctets = [];
    ipv4AddressOctets.forEach((e, i, a) => {
        broadcastAddressOctets.push(e|wildcardMaskOctets[i]);
    });

    // Merge and return complete broadcast address
    return broadcastAddressOctets.join(".");
}

/**
 * Calculate first usable IPv4 address from inputted network address.
 *  
 * @param {string} networkAddress - Valid network address to calculate first usable IPv4 address from.
 * @returns {string} First usable IPv4 address calculated from inputted network address.
 */
export function calculateFirstUsableIpv4Address(networkAddress) {
    // Create octet list from network address
    let networkAddressOctets = networkAddress.split(".");

    // Calculate first usable IPv4 address by adding 1 to last network address octet
    networkAddressOctets[networkAddressOctets.length-1]++;

    // Merge and return complete first usable IPv4 address
    return networkAddressOctets.join(".");
}

/**
 * Calculate last usable IPv4 address from inputted broadcast address.
 *  
 * @param {string} broadcastAddress - Valid broadcast address to calculate first usable IPv4 address from.
 * @returns {string} Last usable IPv4 address calculated from inputted broadcast address.
 */
export function calculateLastUsableIpv4Address(broadcastAddress) {
    // Create octet list from broadcast address
    let broadcastAddressOctets = broadcastAddress.split(".");

    // Calculate last usable IPv4 address by subtracting 1 from the last broadcast address octet
    broadcastAddressOctets[broadcastAddressOctets.length-1]--;

    // Merge and return complete first usable IPv4 address
    return broadcastAddressOctets.join(".");
}

/**
 * Calculate number of total IPv4 addresses in inputted prefix length. 
 * 
 * @param {number} prefixLength - Valid prefix length to calculate total IPv4 addresses.
 * @returns {number} Number of total IPv4 addresses with inputted prefix length.
 */
export function calculateTotalIpv4Addresses(prefixLength) {
    // Calculate and return total IPv4 addresses by evaluating 2^(32-prefixLength)
    return 2**(32-prefixLength);
}

/**
 * Calculate number of usable hosts in inputted prefix length. 
 * 
 * @param {number} prefixLength - Valid prefix length to calculate usable hosts.
 * @returns {number} Number of usable hosts with inputted prefix length.
 */
export function calculateTotalUsableHosts(prefixLength) {
    // Catch edge cases
    if (prefixLength === 31) return 2;
    else if (prefixLength === 32) return 1;

    // Calculate and return total usable hosts by evaluating totalIpv4Addresses - 2
    return calculateTotalIpv4Addresses(prefixLength) - 2;
}

/**
 * Calculate subnet information from inputted CIDR.
 * 
 * @param {string} cidr - Valid CIDR notation to calculate subnet information.
 * @returns {{ subnetMask: string, networkAddress: string, broadcastAddress: string|null, firstUsableIpv4Address: string, lastUsableIpv4Address: string, totalIpv4Addresses: number, totalUsableHosts: number }} JavaScript Object containing calculations from inputted CIDR.
 */
export function calculateSubnet(cidr) {
    // Separate IPv4 address and prefix length
    const ipv4Address = getIpv4AddressFromCidr(cidr);
    const prefixLength = getPrefixLengthFromCidr(cidr);

    // Calculate subnet mask 
    const subnetMask = cidrToSubnetMask(cidr);

    // Calculate network address
    const networkAddress = calculateNetworkAddress(ipv4Address, subnetMask);

    // Calculate broadcast address
    let broadcastAddress = calculateBroadcastAddress(ipv4Address, subnetMask);
    if (prefixLength === 31 || prefixLength === 32) broadcastAddress = null;

    // Calculate first and last usable IPv4 addresses
    let firstUsableIpv4Address = calculateFirstUsableIpv4Address(networkAddress);
    if (prefixLength === 31) firstUsableIpv4Address = networkAddress;
    else if (prefixLength === 32) firstUsableIpv4Address = ipv4Address;

    let lastUsableIpv4Address;
    if (prefixLength === 31) lastUsableIpv4Address = calculateBroadcastAddress(ipv4Address, subnetMask);
    else if (prefixLength === 32) lastUsableIpv4Address = ipv4Address;
    else lastUsableIpv4Address = calculateLastUsableIpv4Address(broadcastAddress);

    // Calculate total number of IPv4 addresses
    const totalIpv4Addresses = calculateTotalIpv4Addresses(prefixLength);

    // Calculate total number of usable hosts
    const totalUsableHosts = calculateTotalUsableHosts(prefixLength);

    // Compile and return calculated information 
    const output = {
        subnetMask,
        networkAddress,
        broadcastAddress,
        firstUsableIpv4Address,
        lastUsableIpv4Address,
        totalIpv4Addresses,
        totalUsableHosts
    };
    return output;
}