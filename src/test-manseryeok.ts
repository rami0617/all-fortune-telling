import * as manseryeok from '@fullstackfamily/manseryeok';
console.log('Exported keys:', Object.keys(manseryeok));
try {
    // Let's print out what methods are there
    const saju = (manseryeok as any).calculateSajuSimple ? (manseryeok as any).calculateSajuSimple(1995, 5, 15, 14) : 'calculateSajuSimple not found';
    console.log('Saju simple result:', saju);
} catch (e) {
    console.error('Error:', e);
}
