
package com.careermate.backend.dto;

import java.util.List;

public record JobMatchResponse(
        boolean success,
        int matchScore,
        String summary,
        List<String> matchedSkills,
        List<String> missingSkills,
        List<String> recommendations
) {}
