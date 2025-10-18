import React, { useState } from 'react';
import { Brain, TrendingUp, AlertTriangle, Lightbulb, BarChart, Copy, Check } from 'lucide-react';

function InsightsPanel({ insights }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(insights);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  // Parse insights into sections
  const parseInsights = (text) => {
    const sections = [];
    const lines = text.split('\n');
    let currentSection = null;
    let currentContent = [];

    lines.forEach(line => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return;

      // Check if line is a section header (contains numbers like "1.", "2.", etc.)
      const sectionMatch = trimmedLine.match(/^(\d+\.)\s*(.+)/);
      if (sectionMatch) {
        // Save previous section
        if (currentSection) {
          sections.push({
            ...currentSection,
            content: currentContent.join('\n')
          });
        }
        
        // Start new section
        const title = sectionMatch[2];
        currentSection = {
          title,
          icon: getSectionIcon(title)
        };
        currentContent = [];
      } else {
        // Add to current section content
        currentContent.push(trimmedLine);
      }
    });

    // Add the last section
    if (currentSection) {
      sections.push({
        ...currentSection,
        content: currentContent.join('\n')
      });
    }

    return sections;
  };

  const getSectionIcon = (title) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('summary') || lowerTitle.includes('statistics')) {
      return <BarChart className="h-5 w-5" />;
    } else if (lowerTitle.includes('trend') || lowerTitle.includes('pattern')) {
      return <TrendingUp className="h-5 w-5" />;
    } else if (lowerTitle.includes('recommendation') || lowerTitle.includes('suggest')) {
      return <Lightbulb className="h-5 w-5" />;
    } else if (lowerTitle.includes('issue') || lowerTitle.includes('problem') || lowerTitle.includes('quality')) {
      return <AlertTriangle className="h-5 w-5" />;
    } else {
      return <Brain className="h-5 w-5" />;
    }
  };

  const getSectionColor = (title) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('summary') || lowerTitle.includes('statistics')) {
      return 'blue';
    } else if (lowerTitle.includes('trend') || lowerTitle.includes('pattern')) {
      return 'green';
    } else if (lowerTitle.includes('recommendation') || lowerTitle.includes('suggest')) {
      return 'yellow';
    } else if (lowerTitle.includes('issue') || lowerTitle.includes('problem') || lowerTitle.includes('quality')) {
      return 'red';
    } else {
      return 'purple';
    }
  };

  const sections = parseInsights(insights);

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center">
          <Brain className="h-5 w-5 mr-2 text-purple-600" />
          AI Insights
        </h2>
        
        <button
          onClick={copyToClipboard}
          className="flex items-center px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 mr-2 text-green-600" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 mr-2" />
              Copy All
            </>
          )}
        </button>
      </div>

      <div className="space-y-6">
        {sections.length > 0 ? (
          sections.map((section, index) => {
            const color = getSectionColor(section.title);
            const colorClasses = {
              blue: 'border-blue-200 bg-blue-50 text-blue-800',
              green: 'border-green-200 bg-green-50 text-green-800',
              yellow: 'border-yellow-200 bg-yellow-50 text-yellow-800',
              red: 'border-red-200 bg-red-50 text-red-800',
              purple: 'border-purple-200 bg-purple-50 text-purple-800'
            };

            return (
              <div key={index} className={`border rounded-lg p-4 ${colorClasses[color]}`}>
                <div className="flex items-center mb-3">
                  <div className={`p-2 rounded-full bg-white shadow-sm mr-3 text-${color}-600`}>
                    {section.icon}
                  </div>
                  <h3 className="font-semibold text-lg">{section.title}</h3>
                </div>
                <div className="prose prose-sm max-w-none">
                  {section.content.split('\n').map((paragraph, pIndex) => {
                    if (!paragraph.trim()) return null;
                    
                    // Check if it's a bullet point
                    if (paragraph.trim().startsWith('-') || paragraph.trim().startsWith('•')) {
                      return (
                        <li key={pIndex} className="ml-4 mb-2">
                          {paragraph.trim().substring(1).trim()}
                        </li>
                      );
                    }
                    
                    return (
                      <p key={pIndex} className="mb-2 leading-relaxed">
                        {paragraph.trim()}
                      </p>
                    );
                  })}
                </div>
              </div>
            );
          })
        ) : (
          // Fallback for unstructured insights
          <div className="border border-purple-200 bg-purple-50 rounded-lg p-4">
            <div className="flex items-center mb-3">
              <div className="p-2 rounded-full bg-white shadow-sm mr-3 text-purple-600">
                <Brain className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-lg text-purple-800">AI Analysis</h3>
            </div>
            <div className="prose prose-sm max-w-none text-purple-800">
              {insights.split('\n').map((paragraph, index) => {
                if (!paragraph.trim()) return null;
                return (
                  <p key={index} className="mb-2 leading-relaxed">
                    {paragraph.trim()}
                  </p>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          💡 These insights are generated by AI and should be reviewed for accuracy
        </p>
      </div>
    </div>
  );
}

export default InsightsPanel;