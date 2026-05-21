"use client";

import React, { useState } from "react";
import { FortuneInput, MbtiType, BloodType } from "../../types/fortune";
import { Calendar, Clock, User, Award, ShieldAlert } from "lucide-react";

interface SajuInputFormProps {
  onSubmit: (input: FortuneInput) => void;
  isLoading: boolean;
}

const MBTI_OPTIONS: MbtiType[] = [
  "INFJ", "INTJ", "INFP", "INTP",
  "ISFJ", "ISTJ", "ISFP", "ISTP",
  "ENFJ", "ENTJ", "ENFP", "ENTP",
  "ESFJ", "ESTJ", "ESFP", "ESTP"
];

const BLOOD_OPTIONS: BloodType[] = ["A", "B", "O", "AB"];

export default function SajuInputForm({ onSubmit, isLoading }: SajuInputFormProps) {
  const [gender, setGender] = useState<"Male" | "Female">("Male");
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [isHourUnknown, setIsHourUnknown] = useState(false);
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [mbti, setMbti] = useState<MbtiType | "">("");
  const [bloodType, setBloodType] = useState<BloodType | "">("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Defensive Design: validation
    if (!birthDate) {
      setError("생년월일을 선택해 주세요.");
      return;
    }

    const inputData: FortuneInput = {
      birthDate,
      calendarType,
      gender,
    };

    if (!isHourUnknown && birthTime) {
      inputData.birthTime = birthTime;
    }

    if (mbti) {
      inputData.mbti = mbti as MbtiType;
    }

    if (bloodType) {
      inputData.bloodType = bloodType as BloodType;
    }

    onSubmit(inputData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl mx-auto p-6 md:p-8 rounded-3xl bg-neutral-900/60 border border-purple-500/20 backdrop-blur-xl shadow-2xl shadow-purple-900/20 space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
          사주 & 성격 융합 분석
        </h2>
        <p className="text-sm text-neutral-400">
          태어난 시간과 심리 유형을 입력하여 나만의 운명 지도를 완성하세요.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-red-300 text-sm animate-shake">
          <ShieldAlert className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Gender & Calendar Selection */}
      <div className="grid grid-cols-2 gap-4">
        {/* Gender */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-purple-400" />
            성별
          </label>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/40 border border-neutral-800">
            <button
              type="button"
              onClick={() => setGender("Male")}
              className={`py-2 text-sm font-medium rounded-lg transition-all ${
                gender === "Male"
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-950/50"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              남성 (乾命)
            </button>
            <button
              type="button"
              onClick={() => setGender("Female")}
              className={`py-2 text-sm font-medium rounded-lg transition-all ${
                gender === "Female"
                  ? "bg-pink-600 text-white shadow-lg shadow-pink-950/50"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              여성 (坤命)
            </button>
          </div>
        </div>

        {/* Calendar Type */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-purple-400" />
            양력/음력
          </label>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/40 border border-neutral-800">
            <button
              type="button"
              onClick={() => setCalendarType("solar")}
              className={`py-2 text-sm font-medium rounded-lg transition-all ${
                calendarType === "solar"
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-950/50"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              양력 (Solar)
            </button>
            <button
              type="button"
              onClick={() => setCalendarType("lunar")}
              className={`py-2 text-sm font-medium rounded-lg transition-all ${
                calendarType === "lunar"
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-950/50"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              음력 (Lunar)
            </button>
          </div>
        </div>
      </div>

      {/* Birth Date & Birth Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Birth Date */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-purple-400" />
            생년월일
          </label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full py-2.5 px-4 rounded-xl bg-black/40 border border-neutral-800 text-neutral-200 text-sm focus:outline-none focus:border-purple-500 transition-colors [color-scheme:dark]"
            required
          />
        </div>

        {/* Birth Time */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-purple-400" />
              태어난 시간
            </label>
            <label className="flex items-center gap-1 text-xs text-neutral-400 cursor-pointer">
              <input
                type="checkbox"
                checked={isHourUnknown}
                onChange={(e) => setIsHourUnknown(e.target.checked)}
                className="rounded border-neutral-800 text-purple-600 focus:ring-0 cursor-pointer"
              />
              시간 모름
            </label>
          </div>
          <input
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            disabled={isHourUnknown}
            className={`w-full py-2.5 px-4 rounded-xl bg-black/40 border border-neutral-800 text-neutral-200 text-sm focus:outline-none focus:border-purple-500 transition-colors [color-scheme:dark] ${
              isHourUnknown ? "opacity-40 cursor-not-allowed" : ""
            }`}
          />
        </div>
      </div>

      {/* MBTI & Blood Type (Optional for Defensive Fallback) */}
      <div className="grid grid-cols-2 gap-4">
        {/* MBTI */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-purple-400" />
            MBTI <span className="text-neutral-500 font-normal">(선택)</span>
          </label>
          <select
            value={mbti}
            onChange={(e) => setMbti(e.target.value as MbtiType | "")}
            className="w-full py-2.5 px-4 rounded-xl bg-black/40 border border-neutral-800 text-neutral-300 text-sm focus:outline-none focus:border-purple-500 transition-colors appearance-none"
          >
            <option value="">모름 / 건너뛰기</option>
            {MBTI_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Blood Type */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-purple-400" />
            혈액형 <span className="text-neutral-500 font-normal">(선택)</span>
          </label>
          <select
            value={bloodType}
            onChange={(e) => setBloodType(e.target.value as BloodType | "")}
            className="w-full py-2.5 px-4 rounded-xl bg-black/40 border border-neutral-800 text-neutral-300 text-sm focus:outline-none focus:border-purple-500 transition-colors appearance-none"
          >
            <option value="">모름 / 건너뛰기</option>
            {BLOOD_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}형
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3.5 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-purple-500/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            운명 지도 해독 중...
          </>
        ) : (
          "운명 지도 분석하기"
        )}
      </button>
    </form>
  );
}
