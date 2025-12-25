// Demonstrate the speed difference
const crypto = require('crypto');

// function timeHashingMethods() {
//     const password = "myPassword123";
//     const salt = crypto.randomBytes(16);

//     // Method 1: Fast SHA-512 (VULNERABLE)
//     console.time('SHA-512 (Fast)');
//     for (let i = 0; i < 1000; i++) {
//         crypto.createHash('sha512')
//             .update(password + salt.toString('hex'))
//             .digest('hex');
//     }
//     console.timeEnd('SHA-512 (Fast)');
//     // Output: ~5ms for 1000 hashes

//     // Method 2: PBKDF2 with iterations (SECURE)
//     console.time('PBKDF2 (Slow)');
//     for (let i = 0; i < 10; i++) {  // Only 10 iterations, not 1000!
//         crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512');
//     }
//     console.timeEnd('PBKDF2 (Slow)');
//     // Output: ~1000ms for just 10 hashes
// }

// Real-world attack simulation
function simulateAttack() {
    const targetHash = "a1b2c3d4e5f6..."; // The hash we're trying to crack
    const salt = "known_salt_value";

    console.log('🚨 Brute Force Attack Simulation:');

    // Common passwords list (attackers use these first)
    const commonPasswords = [
        "123456", "password", "123456789", "12345678",
        "12345", "1234567", "admin", "123123"
    ];

    // SHA-512 attack (FAST - BAD!)
    console.time('SHA-512 Attack');
    commonPasswords.forEach(pwd => {
        const hash = crypto.createHash('sha512')
            .update(pwd + salt)
            .digest('hex');
        // Check if hash matches target...
    });
    console.timeEnd('SHA-512 Attack');
    // Result: All 8 passwords tested in ~0.1ms

    // PBKDF2 attack (SLOW - GOOD!)
    console.time('PBKDF2 Attack'); //bcrypt - production
    commonPasswords.slice(0, 2).forEach(pwd => { // Only test 2!
        const hash = crypto.pbkdf2Sync(pwd, salt, 100000, 64, 'sha512');
        // Check if hash matches target...
    });
    console.timeEnd('PBKDF2 Attack');
    // Result: Just 2 passwords took ~200ms
}

// timeHashingMethods();
simulateAttack();