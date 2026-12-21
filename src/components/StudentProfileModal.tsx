import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, SkillOffered, SkillWanted } from '../types';
import { UserAvatar } from './UserAvatar';
import {
  X,
  Star,
  BookOpen,
  GraduationCap,
  Sparkles,
  ArrowRightLeft,
  MessageSquare,
  Clock,
  MapPin,
  CheckCircle2,
  Calendar,
  Award,
  Plus,
  Trash2,
  Edit2,
  Check,
} from 'lucide-react';

interface StudentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: User;
  currentUser: User | null;
  onProposeSwap: (student: User) => void;
  onUpdateUser?: (updatedUser: User) => void;
}

export const StudentProfileModal: React.FC<StudentProfileModalProps> = ({
  isOpen,
  onClose,
  student,
  currentUser,
  onProposeSwap,
  onUpdateUser,
}) => {
  const isSelf = currentUser?.id === student.id;
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'skills' | 'reviews' | 'badges'>('skills');

  // Edit State for self
  const [editBio, setEditBio] = useState(student.bio);
  const [editAvailability, setEditAvailability] = useState(student.availability);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillOffered['category']>('Computer Science & Tech');
  const [newSkillLevel, setNewSkillLevel] = useState<SkillOffered['level']>('Intermediate');

  if (!isOpen) return null;

  const handleSaveProfile = () => {
    if (onUpdateUser && isSelf) {
      const updated: User = {
        ...student,
        bio: editBio,
        availability: editAvailability,
      };
      onUpdateUser(updated);
      setIsEditing(false);
    }
  };

  const handleAddSkill = () => {
    if (!newSkillName.trim() || !onUpdateUser || !isSelf) return;
    const newSkill: SkillOffered = {
      id: `so-${Date.now()}`,
      name: newSkillName.trim(),
      category: newSkillCategory,
      level: newSkillLevel,
      endorsements: 1,
      tagColor: 'blue',
    };
    const updated: User = {
      ...student,
      skillsOffered: [...student.skillsOffered, newSkill],
    };
    onUpdateUser(updated);
    setNewSkillName('');
  };

  const handleRemoveSkill = (skillId: string) => {
    if (!onUpdateUser || !isSelf) return;
    const updated: User = {
      ...student,
      skillsOffered: student.skillsOffered.filter((s) => s.id !== skillId),
    };
    onUpdateUser(updated);
  };

  return (
    <div
      id="student-profile-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        id="student-profile-modal-content"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-2xl my-8 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cover Header */}
        <div className="relative h-28 sm:h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 p-6 flex items-start justify-between text-white">
          <button
            id="student-profile-close-btn"
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Profile Card Intro Overlay */}
        <div className="px-6 pb-6 pt-0 -mt-12 sm:-mt-14 max-h-[75vh] overflow-y-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-end gap-3.5">
              <UserAvatar
                name={student.name}
                size="3xl"
                verified={student.verifiedStudent}
                className="ring-4 ring-white dark:ring-slate-900 shadow-lg"
              />

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 dark:text-white">
                    {student.name}
                  </h2>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60 flex items-center gap-1">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span>{student.rating.toFixed(2)}</span>
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5 mt-0.5">
                  <BookOpen size={14} />
                  <span>{student.fieldOfStudy}</span>
                </p>

                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
                  <GraduationCap size={14} />
                  <span>{student.university} • {student.yearOfStudy} (Age {student.age})</span>
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              {isSelf ? (
                <button
                  type="button"
                  onClick={() => {
                    if (isEditing) handleSaveProfile();
                    else setIsEditing(true);
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isEditing ? <Check size={14} /> : <Edit2 size={14} />}
                  <span>{isEditing ? 'Save Changes' : 'Edit My Profile'}</span>
                </button>
              ) : (
                <button
                  id={`modal-propose-swap-${student.id}`}
                  type="button"
                  onClick={() => {
                    onClose();
                    onProposeSwap(student);
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ArrowRightLeft size={14} />
                  <span>Propose Skill Swap</span>
                </button>
              )}
            </div>
          </div>

          {/* Student Bio */}
          <div className="py-4 border-b border-slate-200 dark:border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              About the Student
            </h4>
            {isEditing ? (
              <textarea
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                rows={3}
                className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {student.bio}
              </p>
            )}

            <div className="flex items-center gap-4 mt-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Clock size={13} className="text-blue-500" />
                <span>{isEditing ? 'Availability:' : student.availability}</span>
              </span>
              {student.location && (
                <span className="flex items-center gap-1">
                  <MapPin size={13} className="text-rose-500" />
                  <span>{student.location}</span>
                </span>
              )}
            </div>

            {isEditing && (
              <input
                type="text"
                value={editAvailability}
                onChange={(e) => setEditAvailability(e.target.value)}
                placeholder="e.g. Mon & Wed 4-7pm, Sat mornings"
                className="mt-2 w-full p-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            )}
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex items-center gap-2 pt-4 pb-2">
            <button
              type="button"
              onClick={() => setActiveTab('skills')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'skills'
                  ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Skills & Offerings ({student.skillsOffered.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'reviews'
                  ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Peer Reviews ({student.reviews.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('badges')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'badges'
                  ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Badges & Honors ({student.academicProgress.badges.length})
            </button>
          </div>

          {/* Tab 1: Skills */}
          {activeTab === 'skills' && (
            <div className="space-y-4 pt-2">
              {/* Skills Offered */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                  <Sparkles size={13} />
                  Skills {student.name.split(' ')[0]} Can Teach
                </h4>
                <div className="space-y-2">
                  {student.skillsOffered.map((skill) => (
                    <div
                      key={skill.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-start justify-between gap-3"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {skill.name}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                            {skill.level}
                          </span>
                          <span className="text-[10px] text-amber-500 font-semibold flex items-center gap-0.5">
                            <Star size={10} className="fill-amber-500" />
                            {skill.endorsements} endorsements
                          </span>
                        </div>
                        {skill.description && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                            {skill.description}
                          </p>
                        )}
                      </div>
                      {isSelf && (
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill.id)}
                          className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                          title="Remove skill"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {isSelf && (
                  <div className="mt-3 p-3 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40">
                    <p className="text-xs font-bold text-blue-900 dark:text-blue-300 mb-2">Add New Skill to Offer</p>
                    <div className="flex flex-col sm:flex-row items-center gap-2">
                      <input
                        type="text"
                        placeholder="Skill name (e.g. Next.js, Organic Chem)"
                        value={newSkillName}
                        onChange={(e) => setNewSkillName(e.target.value)}
                        className="w-full sm:flex-1 px-2.5 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                      />
                      <select
                        value={newSkillLevel}
                        onChange={(e) => setNewSkillLevel(e.target.value as any)}
                        className="w-full sm:w-32 px-2 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                        <option value="Expert">Expert</option>
                      </select>
                      <button
                        type="button"
                        onClick={handleAddSkill}
                        className="w-full sm:w-auto px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Plus size={14} />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Skills Wanted */}
              <div className="pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2 flex items-center gap-1.5">
                  <ArrowRightLeft size={13} />
                  Skills {student.name.split(' ')[0]} Wants to Learn
                </h4>
                <div className="space-y-2">
                  {student.skillsWanted.map((skill) => (
                    <div
                      key={skill.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {skill.name}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                          {skill.urgency} Urgency
                        </span>
                      </div>
                      {skill.goal && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                          Goal: {skill.goal}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Reviews */}
          {activeTab === 'reviews' && (
            <div className="space-y-3 pt-2">
              {student.reviews.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">
                  No peer reviews yet. Complete your first swap to earn reviews!
                </p>
              ) : (
                student.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <UserAvatar
                          name={rev.reviewerName}
                          size="sm"
                          shape="rounded-full"
                        />
                        <div>
                          <p className="text-xs font-bold text-slate-900 dark:text-white">
                            {rev.reviewerName}
                          </p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400">
                            {rev.reviewerField}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} size={12} className="fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                      "{rev.comment}"
                    </p>
                    <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
                      <span>Exchanged: {rev.skillExchanged}</span>
                      <span>{rev.date}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Tab 3: Badges */}
          {activeTab === 'badges' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {student.academicProgress.badges.map((b) => (
                <div
                  key={b.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-start gap-2.5"
                >
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-300">
                    <Award size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h5 className="text-xs font-bold text-slate-900 dark:text-white">{b.title}</h5>
                      <span className="text-[9px] px-1.5 rounded font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        {b.tier}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {b.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
