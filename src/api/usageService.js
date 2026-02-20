import { db } from '../lib/firebase';
import { doc, getDoc, updateDoc, serverTimestamp, increment } from 'firebase/firestore';

const WEEK_IN_MS = 7 * 24 * 60 * 60 * 1000;
const FREE_LIMIT = 5;

export const checkQuota = async (userId) => {
    if (!userId) return { allowed: false, remaining: 0, reason: 'Please login to generate ideas' };

    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) return { allowed: false, remaining: 0, reason: 'User profile not found' };

    const userData = userSnap.data();

    // Check if we need to reset the count (weekly reset)
    const lastReset = userData.last_reset_date?.toDate() || new Date(0);
    const now = new Date();

    if (now - lastReset > WEEK_IN_MS) {
        await updateDoc(userRef, {
            generation_count: 0,
            last_reset_date: serverTimestamp()
        });
        return { allowed: true, remaining: FREE_LIMIT, isPremium: userData.isPremium };
    }

    if (userData.isPremium) return { allowed: true, remaining: Infinity, isPremium: true };

    const remaining = Math.max(0, FREE_LIMIT - userData.generation_count);
    return {
        allowed: remaining > 0,
        remaining,
        isPremium: false,
        reason: remaining <= 0 ? 'Weekly limit reached. Upgrade to Premium for unlimited ideas!' : null
    };
};

export const consumeQuota = async (userId) => {
    if (!userId) return;
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
        generation_count: increment(1)
    });
};
