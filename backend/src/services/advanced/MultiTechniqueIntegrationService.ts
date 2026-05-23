/**
 * Multi-Technique Integration Service
 * Enables sophisticated blending of multiple memory methods
 * Creates synergistic encoding strategies
 */

import { logger } from '../../utils/logger';
import { IMultiTechniqueEncoding, MemoryTechnique, ITechniqueLay, IAssociationNode } from '../../types/advanced.types';
import { v4 as uuidv4 } from 'uuid';

export class MultiTechniqueIntegrationService {
  /**
   * Analyze optimal technique combination for content
   * Recommends which techniques work best together
   */
  public analyzeOptimalCombination(
    content: string,
    userProficiency: Record<MemoryTechnique, number>,
    learningGoal: 'speed' | 'accuracy' | 'longevity' | 'flexibility'
  ): {
    primaryTechnique: MemoryTechnique;
    supportingTechniques: MemoryTechnique[];
    expectedSynergy: number;
    timeEstimate: number;
    reasoning: string;
  } {
    logger.info('[MultiTechnique] Analyzing optimal technique combination');

    // Determine content characteristics
    const contentAnalysis = this.analyzeContentCharacteristics(content);

    // Match techniques to content type
    const matchedTechniques = this.matchTechniquesToContent(
      contentAnalysis,
      userProficiency
    );

    // Rank by user proficiency
    const rankedTechniques = this.rankByProficiency(
      matchedTechniques,
      userProficiency,
      learningGoal
    );

    // Select primary and supporting
    const primary = rankedTechniques[0];
    const supporting = rankedTechniques.slice(1, 3);

    // Calculate expected synergy
    const expectedSynergy = this.calculateExpectedSynergy(primary, supporting);

    const timeEstimate = this.estimateEncodingTime(primary, supporting, content.length);

    const reasoning = this.generateRecommendationReasoning(
      primary,
      supporting,
      contentAnalysis,
      learningGoal
    );

    return {
      primaryTechnique: primary,
      supportingTechniques: supporting,
      expectedSynergy,
      timeEstimate,
      reasoning,
    };
  }

  /**
   * Analyze content characteristics
   */
  private analyzeContentCharacteristics(content: string): {
    hasNumbers: boolean;
    hasNames: boolean;
    hasSpatialElements: boolean;
    hasSequence: boolean;
    hasVisualElements: boolean;
    complexity: number; // 0-100
    length: number;
  } {
    const numberPattern = /\d+/g;
    const namePattern = /[A-Z][a-z]+ [A-Z][a-z]+/g;

    return {
      hasNumbers: !!content.match(numberPattern),
      hasNames: !!content.match(namePattern),
      hasSpatialElements: /location|place|building|room|area|direction/i.test(content),
      hasSequence: /order|sequence|list|steps|stages/i.test(content),
      hasVisualElements: /color|shape|image|visual|picture/i.test(content),
      complexity: Math.min(content.split(' ').length / 10, 100),
      length: content.length,
    };
  }

  /**
   * Match techniques to content type
   */
  private matchTechniquesToContent(
    analysis: any,
    proficiency: Record<MemoryTechnique, number>
  ): MemoryTechnique[] {
    const recommendations: MemoryTechnique[] = [];

    if (analysis.hasSpatialElements) {
      recommendations.push(MemoryTechnique.MEMORY_PALACE);
    }

    if (analysis.hasNumbers) {
      recommendations.push(MemoryTechnique.MAJOR_SYSTEM);
      recommendations.push(MemoryTechnique.PAO_SYSTEM);
    }

    if (analysis.hasNames) {
      recommendations.push(MemoryTechnique.NAME_FACE);
    }

    if (analysis.hasSequence) {
      recommendations.push(MemoryTechnique.STORY_CHAIN);
      recommendations.push(MemoryTechnique.LINK_SYSTEM);
    }

    if (analysis.complexity > 50) {
      recommendations.push(MemoryTechnique.CHUNKING);
    }

    return recommendations.length > 0
      ? recommendations
      : [MemoryTechnique.STORY_CHAIN]; // Default fallback
  }

  /**
   * Rank techniques by user proficiency and learning goal
   */
  private rankByProficiency(
    techniques: MemoryTechnique[],
    proficiency: Record<MemoryTechnique, number>,
    goal: string
  ): MemoryTechnique[] {
    return techniques.sort((a, b) => {
      const profA = proficiency[a] || 0;
      const profB = proficiency[b] || 0;

      // Weight by proficiency
      let scoreA = profA;
      let scoreB = profB;

      // Adjust for learning goal
      if (goal === 'speed') {
        scoreA *= 1.2; // Prefer faster techniques
      } else if (goal === 'longevity') {
        scoreA *= 1.1; // Prefer retention-focused
      }

      return scoreB - scoreA;
    });
  }

  /**
   * Calculate expected synergy between techniques
   */
  private calculateExpectedSynergy(
    primary: MemoryTechnique,
    supporting: MemoryTechnique[]
  ): number {
    // Synergy matrix: how well techniques complement each other
    const synergyMap: Record<MemoryTechnique, Record<MemoryTechnique, number>> = {
      [MemoryTechnique.MEMORY_PALACE]: {
        [MemoryTechnique.STORY_CHAIN]: 0.95,
        [MemoryTechnique.MAJOR_SYSTEM]: 0.85,
        [MemoryTechnique.NAME_FACE]: 0.80,
        [MemoryTechnique.LINK_SYSTEM]: 0.90,
      },
      [MemoryTechnique.MAJOR_SYSTEM]: {
        [MemoryTechnique.PAO_SYSTEM]: 0.92,
        [MemoryTechnique.MEMORY_PALACE]: 0.85,
        [MemoryTechnique.CHUNKING]: 0.88,
      },
      [MemoryTechnique.STORY_CHAIN]: {
        [MemoryTechnique.LINK_SYSTEM]: 0.88,
        [MemoryTechnique.MEMORY_PALACE]: 0.95,
        [MemoryTechnique.CHUNKING]: 0.85,
      },
      // ... extend for all techniques
    };

    let totalSynergy = 1.0;

    for (const technique of supporting) {
      const synergy = synergyMap[primary]?.[technique] || 0.7;
      totalSynergy *= synergy;
    }

    return Math.min(totalSynergy * 2.5, 2.5); // Cap at 2.5x
  }

  /**
   * Estimate encoding time
   */
  private estimateEncodingTime(
    primary: MemoryTechnique,
    supporting: MemoryTechnique[],
    contentLength: number
  ): number {
    const baseTimes: Record<MemoryTechnique, number> = {
      [MemoryTechnique.MEMORY_PALACE]: 2, // seconds per item
      [MemoryTechnique.MAJOR_SYSTEM]: 1.5,
      [MemoryTechnique.PAO_SYSTEM]: 2,
      [MemoryTechnique.NAME_FACE]: 3,
      [MemoryTechnique.STORY_CHAIN]: 2.5,
      [MemoryTechnique.CHUNKING]: 1,
      [MemoryTechnique.PEGGING]: 2,
      [MemoryTechnique.DOMINIC_SYSTEM]: 2.5,
      [MemoryTechnique.ALPHABET_PAGING]: 1.5,
      [MemoryTechnique.BODY_ROUTE]: 2,
      [MemoryTechnique.LINK_SYSTEM]: 2.2,
    };

    let totalTime = baseTimes[primary] || 2;

    // Supporting techniques add overhead
    for (const technique of supporting) {
      totalTime += (baseTimes[technique] || 2) * 0.3; // 30% overhead
    }

    // Estimate items from content length
    const estimatedItems = Math.ceil(contentLength / 50); // Roughly 50 chars per item
    return Math.round(estimatedItems * totalTime);
  }

  /**
   * Generate recommendation reasoning
   */
  private generateRecommendationReasoning(
    primary: MemoryTechnique,
    supporting: MemoryTechnique[],
    analysis: any,
    goal: string
  ): string {
    return `Primary: ${primary} for its efficiency with your content type. 
    Supported by ${supporting.join(', ')} for enhanced ${goal} and cross-technique reinforcement.`;
  }

  /**
   * Create multi-technique encoding
   */
  public createMultiTechniqueEncoding(
    memoryObjectId: string,
    userId: string,
    primary: MemoryTechnique,
    supporting: MemoryTechnique[]
  ): IMultiTechniqueEncoding {
    logger.info(
      `[MultiTechnique] Creating encoding: ${primary} + ${supporting.join(',')}`
    );

    const techniqueLayers: ITechniqueLay[] = [
      {
        technique: primary,
        encoding: {},
        strength: 100,
        retrievalCues: [],
        failurePatterns: [],
      },
      ...supporting.map((tech) => ({
        technique: tech,
        encoding: {},
        strength: 80,
        retrievalCues: [],
        failurePatterns: [],
      })),
    ];

    return {
      id: uuidv4(),
      memoryObjectId,
      userId,
      primaryTechnique: primary,
      secondaryTechniques: supporting,
      techniqueLayers,
      synergisticBonus: 1.0,
      totalEncodingTime: 0,
      encodingComplexity: 'moderate',
      palaceNodeLinks: [],
      numericSystemReferences: [],
      narrativeChainSegments: [],
      associationMaps: [],
      createdAt: new Date(),
      lastReviewedAt: null,
    };
  }

  /**
   * Create cross-technique association
   */
  public createAssociation(
    sourceContent: string,
    targetContent: string,
    associationType: 'spatial' | 'visual' | 'semantic' | 'emotional' | 'kinesthetic',
    crossTechniqueRef?: string
  ): IAssociationNode {
    return {
      id: uuidv4(),
      sourceContent,
      targetContent,
      associationType,
      strength: 100,
      crossTechniqueReference: crossTechniqueRef,
    };
  }
}

export default new MultiTechniqueIntegrationService();
