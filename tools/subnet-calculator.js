import { getIpv4AddressFromCidr, getPrefixLengthFromCidr, cidrToSubnetMask } from "./cidr-and-subnet-mask-converter.js";

/*
Find:
    - Subnet Mask DONE
    - Network address DONE
    - Broadcast address DONE
    - First usable IP address DONE
    - Last usable IP address DONE
    - Total IP addresses 
    - Number of usable hosts
*/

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
        networkAddressOctets.push(e&&subnetMaskOctets[i]);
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
    subnetMask.forEach((e, i, a) => { wildcardMask.push(255 - e); });

    // Calculate broadcast address by performing bitwise OR on each IPv4 address and wildcard mask octet
    let broadcastAddressOctets = [];
    ipv4AddressOctets.forEach((e, i, a) => {
        broadcastAddressOctets.push(e&&wildcardMaskOctets[i]);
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

export function calculateSubnet(cidr) {
    // Separate IPv4 address and prefix length
    const ipv4Address = getIpv4AddressFromCidr(cidr);
    const prefixLength = getPrefixLengthFromCidr(cidr);

    // Calculate subnet mask 
    const subnetMask = cidrToSubnetMask(cidr);

    // Calculate network address
    const networkAddress = calculateNetworkAddress(ipv4Address, subnetMask);

    // Calculate broadcast address
    const broadcastAddress = calculateBroadcastAddress(ipv4Address, subnetMask);

    // Calculate first and last usable IPv4 addresses
    const firstUsableIpv4Address = calculateFirstUsableIpv4Address(networkAddress);
    const lastUsableIpv4Address = calculateLastUsableIpv4Address(broadcastAddress);

    // 

    // Compile and return calculated information 
    const output = {
        subnetMask,

    }
    return output;
}