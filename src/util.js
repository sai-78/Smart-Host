

export function optimizeOccupancy(
    freePremiumRooms,
    freeEconomyRooms,
    guests
) {
     // Ensure non-negative values to prevent negative room calculations
    freePremiumRooms = Math.max(0, freePremiumRooms);
    freeEconomyRooms = Math.max(0, freeEconomyRooms);
    
    const premiumCandidates = guests
        .filter((price) => price >= 100)
        .sort((a, b) => b - a);

    const economyCandidates = guests
        .filter((price) => price < 100)
        .sort((a, b) => b - a);

    let premiumUsage = 0;
    let economyUsage = 0;
    let premiumRevenue = 0;
    let economyRevenue = 0;

    const premiumAssigned = premiumCandidates.slice(0, freePremiumRooms);

    premiumUsage = premiumAssigned.length;
    premiumRevenue = premiumAssigned.reduce((sum, p) => sum + p, 0);

    const remainingPremiumRooms = freePremiumRooms - premiumUsage;

    const upgradedGuests = economyCandidates.slice(0, remainingPremiumRooms);

    premiumUsage += upgradedGuests.length;
    premiumRevenue += upgradedGuests.reduce((sum, p) => sum + p, 0);

    const remainingEconomyGuests = economyCandidates.slice(upgradedGuests.length);

    const economyAssigned = remainingEconomyGuests.slice(0, freeEconomyRooms);

    economyUsage = economyAssigned.length;
    economyRevenue = economyAssigned.reduce((sum, p) => sum + p, 0);

    return {
        premiumUsage,
        economyUsage,
        premiumRevenue,
        economyRevenue,
        totalRevenue: premiumRevenue + economyRevenue,
    };
}
