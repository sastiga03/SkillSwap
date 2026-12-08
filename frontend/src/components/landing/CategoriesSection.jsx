import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Code2,
  PenTool,
  Camera,
  Music2,
  Languages,
  Briefcase,
  MessageCircle,
  Film,
  ArrowRight
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Card from '../common/Card';
import Button from '../common/Button';
import { SKILL_CATEGORIES } from '../../data/demoData';
import { useAuth } from '../../context/AuthContext';

const CATEGORY_ICONS = {
  Code2,
  PenTool,
  Camera,
  Music2,
  Languages,
  Briefcase,
  MessageCircle,
  Film
};

const CategoriesSection = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState(SKILL_CATEGORIES[0].id);
  const navigate = useNavigate();
  const { captureIntent } = useAuth();

  const selectedCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === selectedCategoryId) || SKILL_CATEGORIES[0];

  const handleStartWithCategory = (skillName) => {
    captureIntent({
      interestCategory: selectedCategory.title,
      wantToLearn: skillName
    });
    navigate('/login');
  };

  return (
    <section id="explore-skills" className="py-20 sm:py-24 bg-[#0A0D13] border-t border-[#222836]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="POPULAR SKILL CATEGORIES"
          title="Explore a world of skills."
          description="Browse diverse creative, technical, and communication disciplines shared across the community."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] || Code2;
            const isSelected = category.id === selectedCategoryId;

            return (
              <Card
                key={category.id}
                hoverable
                padding="p-5"
                onClick={() => setSelectedCategoryId(category.id)}
                className={`flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#B9A3D8] bg-[#1C212E] ring-1 ring-[#7652A5]'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-[11px] flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#7652A5] text-[#FFFFFF]'
                          : 'bg-[#11151D] text-[#B9A3D8] border border-[#262C3D]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-[#B9A3D8] bg-[#11151D] border border-[#262C3D] px-2.5 py-1 rounded-full tabular-nums">
                      {category.skillsCount} skills
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#FFFFFF]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#9CA3B4] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#262C3D] flex items-center justify-between text-xs font-semibold text-[#B9A3D8]">
                  <span>{isSelected ? 'Selected category' : 'Preview topics'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Interactive Category Sub-skills Bar */}
        <div className="mt-8 rounded-[16px] bg-[#161A24] border border-[#B9A3D8]/30 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-card">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B9A3D8]">
              Trending in {selectedCategory.title}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {selectedCategory.subSkills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleStartWithCategory(skill)}
                  className="px-3 py-1.5 rounded-full bg-[#11151D] border border-[#2A3142] text-xs font-semibold text-[#FFFFFF] hover:border-[#B9A3D8] hover:bg-[#7652A5] transition-colors"
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
          <Button
            variant="primary"
            size="md"
            rightIcon={ArrowRight}
            onClick={() => handleStartWithCategory(selectedCategory.subSkills[0])}
            className="shrink-0"
          >
            Learn {selectedCategory.title}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
