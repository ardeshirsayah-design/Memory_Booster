/**
 * Synaptic Resonance Service
 * Proprietary memory currency system measuring neural encoding strength
 * 
 * Formula: SRM = (Encoding_Efficiency × Retention_Curve × Cross_Technique_Synergy × Temporal_Consolidation) ^ (Mastery_Level)
 */

import { logger } from '../../utils/logger';
import { ISynapticResonance, SynapticTier } from '../../types/advanced.types';
import { v4 as uuidv4 } from 'uuid';

export class SynapticResonanceService {
  /**
   * Calculate SRM for a completed session
   * Sophisticated multi-factor analysis
   */
  public calculateSessionSRM(
    encodingEfficiency: number, // 0-100
    retentionPercentage: number, // 0-100
    crossTechniqueSynergy: number, // 1.0-2.5
    temporalConsolidation: number, // 0-100
    masteryLevel: number // 1-5
  ): number {
    logger.info('[SynapticResonance] Calculating SRM');

    // Normalize all factors to 0-1 range
    const encodingFactor = encodingEfficiency / 100;
    const retentionFactor = retentionPercentage / 100;
    const consolidationFactor = temporalConsolidation / 100;

    // Apply SM-2 algorithm influence for retention curve
    const retentionCurveInfluence = Math.log(1 + retentionFactor * 10) / Math.log(11);

    // Base calculation
    const baseResonance =
      (encodingFactor *
        retentionCurveInfluence *
        crossTechniqueSynergy *
        consolidationFactor) *
      1000; // Scale to 0-1000

    // Apply mastery multiplier (exponential)
    const masteryExponent = 1 + (masteryLevel - 1) * 0.3; // 1.0 to 2.2
    const finalSRM = Math.pow(baseResonance, masteryExponent / 2);

    logger.info(
      `[SynapticResonance] SRM Calculated: ${finalSRM.toFixed(2)} (Level ${masteryLevel})`
    );

    return Math.round(finalSRM);
  }

  /**
   * Calculate synergistic bonus for multi-technique encoding
   */
  public calculateSynergy(
    primaryTechniqueScore: number,
    secondaryTechniquesScores: number[],
    crossTechniqueReferences: number // How many cross-technique connections
  ): number {
    logger.info('[SynapticResonance] Calculating cross-technique synergy');

    let synergyBonus = 1.0; // Base multiplier

    // Secondary technique bonus
    if (secondaryTechniquesScores.length > 0) {
      const avgSecondaryScore = secondaryTechniquesScores.reduce((a, b) => a + b, 0) / secondaryTechniquesScores.length;
      const secondaryBonus = (avgSecondaryScore / 100) * 0.3; // Up to +30%
      synergyBonus += secondaryBonus;
    }

    // Cross-technique reference bonus
    const referenceBonus = Math.min(crossTechniqueReferences * 0.05, 0.5); // Up to +50%
    synergyBonus += referenceBonus;

    // Cap at 2.5x
    return Math.min(synergyBonus, 2.5);
  }

  /**
   * Create SRM profile for user
   */
  public createSynapticProfile(userId: string): ISynapticResonance {
    logger.info(`[SynapticResonance] Creating synaptic profile for ${userId}`);

    return {
      id: uuidv4(),
      userId,
      totalSRM: 0,
      weeklySRM: 0,
      monthlySRM: 0,
      encodingResonance: 0,
      retentionResonance: 0,
      synergyResonance: 0,
      consolidationResonance: 0,
      masteryMultiplier: 1.0,
      tier: SynapticTier.NEURAL_SPARK,
      tierProgress: 0,
      resonanceStreak: 0,
      peakResonanceDay: 0,
      averageDailySRM: 0,
    };
  }

  /**
   * Award SRM and update tier
   */
  public async awardSRM(
    profile: ISynapticResonance,
    srmAmount: number
  ): Promise<{ newTotal: number; tierUp?: boolean; newTier?: SynapticTier }> {
    logger.info(`[SynapticResonance] Awarding ${srmAmount} SRM to ${profile.userId}`);

    profile.totalSRM += srmAmount;
    profile.weeklySRM += srmAmount;
    profile.monthlySRM += srmAmount;
    profile.resonanceStreak += 1;
    profile.averageDailySRM = Math.round(profile.totalSRM / Math.max(profile.resonanceStreak, 1));

    // Check for tier upgrade
    const newTier = this.calculateTier(profile.totalSRM);
    let tierUp = false;

    if (newTier !== profile.tier) {
      tierUp = true;
      profile.tier = newTier;
      profile.tierProgress = 0;

      logger.info(
        `[SynapticResonance] TIER UP! ${profile.userId} → ${newTier}`
      );
    } else {
      profile.tierProgress = this.calculateTierProgress(profile.totalSRM, newTier);
    }

    return {
      newTotal: profile.totalSRM,
      tierUp,
      newTier: tierUp ? newTier : undefined,
    };
  }

  /**
   * Determine tier based on SRM
   */
  private calculateTier(totalSRM: number): SynapticTier {
    if (totalSRM < 100) return SynapticTier.NEURAL_SPARK;
    if (totalSRM < 500) return SynapticTier.SYNAPSE_FORMING;
    if (totalSRM < 2000) return SynapticTier.PATHWAY_DEEPENING;
    if (totalSRM < 10000) return SynapticTier.CRYSTALLINE_CORE;
    return SynapticTier.MYTHIC_PERMANENCE;
  }

  /**
   * Calculate progress within tier (0-100)
   */
  private calculateTierProgress(totalSRM: number, tier: SynapticTier): number {
    const tierThresholds: Record<SynapticTier, [number, number]> = {
      [SynapticTier.NEURAL_SPARK]: [0, 100],
      [SynapticTier.SYNAPSE_FORMING]: [100, 500],
      [SynapticTier.PATHWAY_DEEPENING]: [500, 2000],
      [SynapticTier.CRYSTALLINE_CORE]: [2000, 10000],
      [SynapticTier.MYTHIC_PERMANENCE]: [10000, 50000],
    };

    const [min, max] = tierThresholds[tier];
    return Math.round(((totalSRM - min) / (max - min)) * 100);
  }

  /**
   * Generate SRM summary report
   */
  public generateSRMReport(profile: ISynapticResonance): string {
    const tierDescriptions: Record<SynapticTier, string> = {
      [SynapticTier.NEURAL_SPARK]: '🌟 Your neural pathways are beginning to form',
      [SynapticTier.SYNAPSE_FORMING]: '⚡ Synapses are strengthening and connecting',
      [SynapticTier.PATHWAY_DEEPENING]: '🧠 Deep neural pathways are crystallizing',
      [SynapticTier.CRYSTALLINE_CORE]: '💎 Your memories have become crystalline',
      [SynapticTier.MYTHIC_PERMANENCE]: '👑 You have achieved mythic memory mastery',
    };

    return `
╔════════════════════════════════════════════════════════╗
║        SYNAPTIC RESONANCE REPORT                        ║
╚════════════════════════════════════════════════════════╝

📊 CAREER SRM: ${profile.totalSRM.toLocaleString()}
├─ Weekly: ${profile.weeklySRM}
├─ Monthly: ${profile.monthlySRM}
└─ Tier: ${profile.tier.toUpperCase()}

🎯 CURRENT TIER
├─ Progress: ${profile.tierProgress}%
├─ Status: ${tierDescriptions[profile.tier]}
└─ Daily Average: ${profile.averageDailySRM}

⚙️ RESONANCE COMPONENTS
├─ Encoding: ${profile.encodingResonance}/100
├─ Retention: ${profile.retentionResonance}/100
├─ Synergy: ${profile.synergyResonance}/500
└─ Consolidation: ${profile.consolidationResonance}/100

🔥 STREAKS
├─ Current Streak: ${profile.resonanceStreak} days
└─ Peak Day SRM: ${profile.peakResonanceDay}
    `;
  }
}

export default new SynapticResonanceService();
