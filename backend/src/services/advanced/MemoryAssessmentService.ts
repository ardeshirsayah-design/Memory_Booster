/**
 * Memory Assessment Service
 * Comprehensive pre-test, post-test, and diagnostic evaluation
 * Multi-domain cognitive profiling
 */

import { logger } from '../../utils/logger';
import {
  IMemoryAssessment,
  IAssessmentDomain,
  ICognitiveProfile,
  AssessmentType,
} from '../../types/advanced.types';
import { v4 as uuidv4 } from 'uuid';

export class MemoryAssessmentService {
  /**
   * Create comprehensive pre-test
   * Establishes baseline for memory abilities
   */
  public createPreTest(userId: string): IMemoryAssessment {
    logger.info(`[Assessment] Creating pre-test for ${userId}`);

    const domains: IAssessmentDomain[] = [
      {
        domain: 'spatial',
        baselineScore: 0,
        currentScore: 0,
        improvementPercentage: 0,
        timePerItem: 0,
        accuracy: 0,
        consistency: 0,
      },
      {
        domain: 'numeric',
        baselineScore: 0,
        currentScore: 0,
        improvementPercentage: 0,
        timePerItem: 0,
        accuracy: 0,
        consistency: 0,
      },
      {
        domain: 'verbal',
        baselineScore: 0,
        currentScore: 0,
        improvementPercentage: 0,
        timePerItem: 0,
        accuracy: 0,
        consistency: 0,
      },
      {
        domain: 'visual',
        baselineScore: 0,
        currentScore: 0,
        improvementPercentage: 0,
        timePerItem: 0,
        accuracy: 0,
        consistency: 0,
      },
      {
        domain: 'temporal',
        baselineScore: 0,
        currentScore: 0,
        improvementPercentage: 0,
        timePerItem: 0,
        accuracy: 0,
        consistency: 0,
      },
      {
        domain: 'kinesthetic',
        baselineScore: 0,
        currentScore: 0,
        improvementPercentage: 0,
        timePerItem: 0,
        accuracy: 0,
        consistency: 0,
      },
    ];

    return {
      id: uuidv4(),
      userId,
      type: 'pre_test',
      createdAt: new Date(),
      completedAt: null,
      duration: 0,
      domains,
      totalScore: 0,
      reliabilityScore: 0,
      growthIndex: 0,
      cognitiveProfile: this.createDefaultCognitiveProfile(),
      recommendedTechniques: [],
      strengths: [],
      improvementAreas: [],
      personalizationFactors: {},
    };
  }

  /**
   * Create default cognitive profile
   */
  private createDefaultCognitiveProfile(): ICognitiveProfile {
    return {
      workingMemoryCapacity: 5,
      processingSpeed: 1,
      attentionSpan: 180,
      visualMemory: 50,
      verbalMemory: 50,
      spatialMemory: 50,
      numericMemory: 50,
      processingStyle: 'mixed',
      learningPace: 'moderate',
      optimalLearningTime: 45,
      focusPeakHours: [9, 10, 14, 15, 20, 21],
    };
  }

  /**
   * Evaluate pre-test performance
   */
  public evaluatePreTest(
    assessment: IMemoryAssessment,
    domainScores: Record<string, number>,
    responseTimes: Record<string, number>,
    consistencyScores: Record<string, number>
  ): IMemoryAssessment {
    logger.info(`[Assessment] Evaluating pre-test for ${assessment.userId}`);

    // Update domain scores
    assessment.domains = assessment.domains.map((domain) => ({
      ...domain,
      baselineScore: domainScores[domain.domain] || 0,
      currentScore: domainScores[domain.domain] || 0,
      timePerItem: responseTimes[domain.domain] || 0,
      consistency: consistencyScores[domain.domain] || 0,
    }));

    // Calculate overall score
    assessment.totalScore = this.calculateOverallScore(assessment.domains);
    assessment.reliabilityScore = this.calculateReliability(assessment.domains);

    // Build cognitive profile
    assessment.cognitiveProfile = this.buildCognitiveProfile(
      assessment.domains,
      responseTimes
    );

    // Identify strengths and weaknesses
    assessment.strengths = this.identifyStrengths(assessment.domains);
    assessment.improvementAreas = this.identifyImprovementAreas(assessment.domains);

    // Recommend techniques
    assessment.recommendedTechniques = this.recommendTechniques(
      assessment.cognitiveProfile
    );

    // Set personalization factors
    assessment.personalizationFactors = this.calculatePersonalizationFactors(
      assessment.cognitiveProfile,
      assessment.domains
    );

    assessment.completedAt = new Date();

    return assessment;
  }

  /**
   * Calculate overall memory score (0-1000)
   */
  private calculateOverallScore(domains: IAssessmentDomain[]): number {
    const weights: Record<string, number> = {
      spatial: 0.20,
      numeric: 0.20,
      verbal: 0.20,
      visual: 0.20,
      temporal: 0.10,
      kinesthetic: 0.10,
    };

    let weightedScore = 0;

    for (const domain of domains) {
      const weight = weights[domain.domain] || 0;
      weightedScore += (domain.accuracy / 100) * weight * 1000;
    }

    return Math.round(weightedScore);
  }

  /**
   * Calculate reliability score
   * Measures consistency across attempts
   */
  private calculateReliability(domains: IAssessmentDomain[]): number {
    const consistencyScores = domains.map((d) => d.consistency);
    const avgConsistency = consistencyScores.reduce((a, b) => a + b, 0) / consistencyScores.length;

    // Consistency of 80%+ gives high reliability
    return Math.round(Math.min(avgConsistency * 1.25, 100));
  }

  /**
   * Build detailed cognitive profile
   */
  private buildCognitiveProfile(
    domains: IAssessmentDomain[],
    responseTimes: Record<string, number>
  ): ICognitiveProfile {
    const profile = this.createDefaultCognitiveProfile();

    // Update memory capacities from domain scores
    const domainMap: Record<string, keyof Omit<ICognitiveProfile, 'processingStyle' | 'learningPace' | 'optimalLearningTime' | 'focusPeakHours'>> = {
      spatial: 'spatialMemory',
      numeric: 'numericMemory',
      verbal: 'verbalMemory',
      visual: 'visualMemory',
    };

    for (const domain of domains) {
      const key = domainMap[domain.domain];
      if (key) {
        profile[key] = domain.accuracy;
      }
    }

    // Calculate processing speed
    const avgTime = Object.values(responseTimes).reduce((a, b) => a + b, 0) / Object.keys(responseTimes).length;
    profile.processingSpeed = Math.max(1, 10 / avgTime); // Items per second

    // Determine processing style
    if (profile.spatialMemory > profile.verbalMemory + 10) {
      profile.processingStyle = 'visual';
    } else if (profile.verbalMemory > profile.spatialMemory + 10) {
      profile.processingStyle = 'auditory';
    }

    // Set optimal learning time
    if (avgTime > 5000) {
      profile.optimalLearningTime = 30; // Shorter sessions
    } else if (avgTime < 2000) {
      profile.optimalLearningTime = 60; // Longer sessions
    }

    return profile;
  }

  /**
   * Identify cognitive strengths
   */
  private identifyStrengths(domains: IAssessmentDomain[]): string[] {
    return domains
      .filter((d) => d.accuracy > 75)
      .map((d) => `Strong ${d.domain} memory (${d.accuracy}%)`)
      .sort((a, b) => b.localeCompare(a));
  }

  /**
   * Identify improvement areas
   */
  private identifyImprovementAreas(domains: IAssessmentDomain[]): string[] {
    return domains
      .filter((d) => d.accuracy < 60)
      .map((d) => `Develop ${d.domain} memory (${d.accuracy}%)`)
      .sort((a, b) => a.localeCompare(b));
  }

  /**
   * Recommend techniques based on cognitive profile
   */
  private recommendTechniques(profile: ICognitiveProfile): any[] {
    const recommendations: any[] = [];

    if (profile.spatialMemory > 70) {
      recommendations.push({
        technique: 'memory_palace',
        reasoning: 'Strong spatial memory - memory palace will be very effective',
        effectiveness: 0.95,
      });
    }

    if (profile.numericMemory > 70) {
      recommendations.push({
        technique: 'major_system',
        reasoning: 'Strong numeric capability - Major System will be ideal',
        effectiveness: 0.90,
      });
    }

    if (profile.processingStyle === 'visual') {
      recommendations.push({
        technique: 'visualization',
        reasoning: 'Visual processing strength - leverage visual mnemonics',
        effectiveness: 0.92,
      });
    }

    return recommendations;
  }

  /**
   * Calculate personalization factors
   */
  private calculatePersonalizationFactors(
    profile: ICognitiveProfile,
    domains: IAssessmentDomain[]
  ): Record<string, any> {
    return {
      recommendedSessionDuration: profile.optimalLearningTime,
      recommendedBreakInterval: Math.max(5, Math.floor(profile.optimalLearningTime / 4)),
      optimalPracticeTimes: profile.focusPeakHours,
      difficultyLevel:
        profile.workingMemoryCapacity > 7 ? 'advanced' :
        profile.workingMemoryCapacity > 5 ? 'intermediate' : 'beginner',
      paceMultiplier: profile.processingSpeed > 5 ? 1.5 : profile.processingSpeed > 2 ? 1.0 : 0.7,
      priorityDomains: domains
        .sort((a, b) => a.accuracy - b.accuracy)
        .slice(0, 2)
        .map((d) => d.domain),
    };
  }

  /**
   * Calculate growth index (pre vs post comparison)
   */
  public calculateGrowthIndex(
    preTest: IMemoryAssessment,
    postTest: IMemoryAssessment
  ): number {
    let totalImprovement = 0;
    let domainCount = 0;

    for (let i = 0; i < preTest.domains.length; i++) {
      const preDomain = preTest.domains[i];
      const postDomain = postTest.domains[i];

      const improvement = postDomain.accuracy - preDomain.baselineScore;
      totalImprovement += Math.max(0, improvement); // Only positive improvements
      domainCount++;
    }

    const avgImprovement = totalImprovement / domainCount;
    return Math.round(avgImprovement * 5); // Scale to 0-500
  }

  /**
   * Generate comprehensive assessment report
   */
  public generateAssessmentReport(assessment: IMemoryAssessment): string {
    const reportType = assessment.type === 'pre_test' ? 'BASELINE' : 'PROGRESS';

    return `
╔════════════════════════════════════════════════════════╗
║        MEMORY ASSESSMENT REPORT (${reportType})         ║
╚════════════════════════════════════════════════════════╝

📊 OVERALL SCORE: ${assessment.totalScore}/1000
├─ Reliability: ${assessment.reliabilityScore}%
├─ Growth Index: ${assessment.growthIndex}
└─ Duration: ${(assessment.duration / 1000 / 60).toFixed(1)} minutes

💪 STRENGTHS
${assessment.strengths.map((s) => `├─ ${s}`).join('\n')}

🎯 IMPROVEMENT AREAS
${assessment.improvementAreas.map((a) => `├─ ${a}`).join('\n')}

📈 DOMAIN BREAKDOWN
${assessment.domains.map((d) => `├─ ${d.domain}: ${d.accuracy}% (${d.timePerItem.toFixed(0)}ms/item)`).join('\n')}

💡 RECOMMENDED TECHNIQUES
${assessment.recommendedTechniques.map((t: any) => `├─ ${t.technique}: ${t.reasoning}`).join('\n')}

⚙️ PERSONALIZATION FACTORS
├─ Optimal Session: ${assessment.personalizationFactors.recommendedSessionDuration}min
├─ Best Times: ${assessment.personalizationFactors.optimalPracticeTimes.join(', ')}
└─ Difficulty: ${assessment.personalizationFactors.difficultyLevel.toUpperCase()}
    `;
  }
}

export default new MemoryAssessmentService();
