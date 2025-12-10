import { useEffect, useState } from "react";
import { supabase } from "./ConnectDb";
// import { getQuestion } from './Controller';
//Insert Student Detail Controller

export const InsertStudentDetail = async (
  name,
  device_id,
  categories,
  difficulty
) => {
  try {
    if (!name || !device_id || !categories || !difficulty) {
      return {
        success: false,
        message: "All Field Are Required",
      };
    }
    // Ensure categories is always an array
    const categoryArray = Array.isArray(categories) ? categories : [categories];

    const { data, error } = await supabase
      .from("students")
      .insert([
        {
          name,
          device_id,
          category: categoryArray, // Insert as array
          difficulty,
        },
      ])
      .select();

    if (error) throw error;

    return {
      success: true,
      message: "Student added successfully",
      data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};

// fetch the categoery

export const getAllCategory = async () => {
  try {
    const { data, error } = await supabase.from("questions").select("category");

    if (error) throw error;

    const categories = [
      ...new Set(data.map((item) => item.category).filter(Boolean)),
    ];

    return {
      success: true,
      message: "Fetched all unique categories",
      categories,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};

// get question Controller

// export const getQuestion = async (student_id, categories, difficulty) => {
//   try {
//     if (!student_id || !categories || !difficulty || categories.length === 0) {
//       return { success: false, message: "Missing fields" };
//     }

//     // ensure that category is always an arrray
//     const categoryArray = Array.isArray(categories)
//       ? categories
//       : categories.split(",").map((c) => c.trim());

//     console.log(categoryArray);

//       // check today
//     const today = new Date();
//     const todayDate = today.toISOString().split("T")[0];

//     // calculating the seven days
//     let sevenDayAgo = new Date();
//     sevenDayAgo.setDate(sevenDayAgo.getDate() - 7);

//     // check if today question already exist
//     const { data: existingQuiz, error: existingerror } = await supabase
//       .from("results")
//       .select("question_id")
//       .eq("student_id", student_id)
//       .gte("date", `${todayDate}T00:00:00.000Z`)
//       .lte("date", `${todayDate}T23:59:59.999Z`);

//     if (existingerror) throw existingerror;

//     if (existingQuiz.length < 1) {
//       const questionids = existingQuiz.map((q) => q.question_id);

//       const { data: todayQuestions, error: todayQuestionError } = await supabase
//         .from("questions")
//         .select("*")
//         .in("id", questionids);
//       if (todayQuestionError) todayQuestionError;
//       console.log("todayQuestion",todayQuestions);

//       return {
//         success: false,
//         message: "today quiz already assigned",
//         data: todayQuestions,
//       };
//     }
//     // get all the correct Qustion that will nevershown again
//     const { data: correctAnser, error: correctError } = await supabase
//       .from("results")
//       .select("question_id")
//       .eq("student_id", student_id)
//       .eq("correct", true);

//     if (correctError) throw correctError;
//     // console.log("correct answer ",correctAnser);

//     const correctId = correctAnser.map((id) => id.question_id);

//     // get Wrong question under last seven days
//     const { data: wrongAnsQuestion, error: WrongAnsQueError } = await supabase
//       .from("results")
//       .select("question_id")
//       .eq("student_id", student_id)
//       .eq("correct", false)
//       .gte("date", sevenDayAgo.toISOString());

//     if (WrongAnsQueError) throw WrongAnsQueError;

//     // console.log("wrongAns", wrongAnsQuestion);

//     const wrongQusId = wrongAnsQuestion.map((q) => q.question_id);
//     // fetcb all possible question
//     console.log(difficulty);

//     const { data: allQuestion, error: questionError } = await supabase
//       .from("questions")
//       .select("*")
//       .in("category", categoryArray)
//       .eq("difficulty",difficulty);

//     if (questionError) throw questionError;

//     // filter out both

//     const avaibleQusetion = allQuestion.filter(
//       (q) => !correctId.includes(q.id) && !wrongQusId.includes(q.id)
//     );

//     // Randomly pick 5
//     const selectedQuestions = avaibleQusetion
//       .sort(() => 0.5 - Math.random())
//       .slice(0, 5);

//     // save them for Today Quiz
//     const insertData = selectedQuestions.map((q) => ({
//       student_id,
//       question_id: q.id,
//       score: 0,
//       correct: false,
//       total_questions: 5,
//       correct_answers: 0,
//       date: today.toISOString(),
//     }));

//     if (insertData.length > 1) {
//       const { error: insertError } = await supabase
//         .from("results")
//         .insert(insertData);
//       if (insertError) throw insertError;
//     }
//     console.log(selectedQuestions);

//     return {
//       success: true,
//       message: "Fetched today's 5 questions",
//       data: selectedQuestions,
//     };
//   } catch (error) {
//     return {
//       success: false,
//       message: error.message,
//     };
//   }
// };

export const getQuestion = async (student_id, categories, difficulty) => {
  try {
    if (!student_id || !categories || !difficulty || categories.length === 0) {
      return { success: false, message: "Missing fields" };
    }
    // update streak
    await updateStreak(student_id);
    //  console.log("strak : ", streak?.streak);

    //  If categories comes as a comma-separated string, split it into an array
    const categoryArray = Array.isArray(categories)
      ? categories
      : categories.split(",").map((cat) => cat.trim());

    const difficultyValue = String(difficulty).trim().toLowerCase();

    // exclude the day question
    const today = new Date().toISOString().split("T")[0];
    const { data: todayData, error: todayError } = await supabase
      .from("sessionquestion")
      .select("question_id")
      .eq("student_id", student_id)
      .eq("date", today);

    if (todayError) throw todayError;

    const todayIds = todayData?.map((r) => r?.question_id) || [];

    //  Fetch all correct answers (these will never be repeated)
    const { data: correctResults, error: correctError } = await supabase
      .from("sessionquestion")
      .select("question_id")
      .eq("student_id", student_id)
      .eq("is_correct", true);

    if (correctError) throw correctError;
    const correctIds = correctResults?.map((r) => r.question_id) || [];

    // Avoid  wrongcquestion for seven days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const sevenDaysAgoStr = sevenDaysAgo.toISOString().split("T")[0];

    const { data: wrongResults, error: wrongError } = await supabase
      .from("sessionquestion")
      .select("question_id")
      .eq("student_id", student_id)
      .eq("is_correct", false)
      .gte("date", sevenDaysAgoStr);

    if (wrongError) throw wrongError;

    const wrongIds = wrongResults?.map((r) => r.question_id) || [];

    // combin the exclude list
    const excludeListofIds = [
      ...new Set([...todayIds, ...correctIds, ...wrongIds]),
    ];

    //Fetch questions
    let query = supabase
      .from("questions")
      .select("*")
      .in("category", categoryArray)
      .eq("difficulty", difficultyValue);

    if (excludeListofIds.length > 1) {
      query = query.not("id", "in", `(${excludeListofIds.join(",")})`);
    }
    // limit to 5 question
    query = query.limit(5);

    const { data: dailyQuestion, error: dailyQusetionError } = await query;
    if (dailyQusetionError) throw dailyQusetionError;

    // Shuffle for randomness

    const shuffled = dailyQuestion.sort(() => 0.5 - Math.random()).slice(0, 5);
    return {
      success: true,
      message: "5 daily questions fetched successfully (testing mode)",
      data: shuffled,
    };
  } catch (error) {
    console.error("Error fetching questions:", error.message);
    return { success: false, message: error.message };
  }
};

export const handleSubmitQuestion = async (
  student_id,
  question_id,
  is_correct,
  selectedOption
) => {
  try {
    if (!student_id || !question_id || typeof is_correct !== "boolean") {
      return { success: false, message: "All fields are required" };
    }

    const today = new Date().toISOString().split("T")[0];

    // Check if the record already exists for this student-question pair
    const { data: existing, error: fetchError } = await supabase
      .from("sessionquestion")
      .select("*")
      .eq("student_id", student_id)
      .eq("question_id", question_id)
      .maybeSingle();

    if (fetchError) throw fetchError;
    const { data: scoreData, error: scoreError } = await getScore(student_id);
    if (scoreError) throw scoreError; // FIX: Access the score via the 'data' property

    let currentScore = scoreData?.data || 0;

    if (is_correct) {
      currentScore += 1;
    }
    console.log("scoree", currentScore);

    if (existing) {
      // Update existing record is_correct and date only
      const { error: updateError } = await supabase
        .from("sessionquestion")
        .update({
          is_correct,
          score: currentScore,
          your_answer: selectedOption,
          date: today,
        })
        .eq("id", existing.id);

      if (updateError) throw updateError;

      return { success: true, message: "Question result updated successfully" };
    } else {
      // Create new record for first-time question attempt
      const { error: insertError } = await supabase
        .from("sessionquestion")
        .insert([
          {
            student_id,
            question_id,
            is_correct,
            score: currentScore,
            your_answer: selectedOption,
            date: today,
          },
        ]);

      if (insertError) throw insertError;

      return { success: true, message: "result added successfully" };
    }
  } catch (error) {
    console.error(
      "Error handling question submission:",
      error.message || error
    );
    return {
      success: false,
      message: "Something went wrong while submitting the question",
    };
  }
};
// get the score
// export const getScore = async (student_id) => {
//   try {
//     const { data: existingScore, error: existingScoreError } = await supabase
//       .from("sessionquestion")
//       .select("score")
//       .eq("student_id", student_id)
//       .order("date", { ascending: false })
//       .limit(1)
//       .single();

//     if (existingScoreError) throw existingScoreError;

//     console.log("existing score", existingScore.score);

//     const newScore = existingScore?.score || 0;

//     return {
//       success: true,
//       message: "getting the current score  ",
//       data: newScore,
//     };
//   } catch (error) {
//     console.error("Error in  updating score ", error.message || error);
//     return {
//       success: false,
//       message: "Something went wrong while geting the score",
//     };
//   }
// };

// getScoore Controller

export const getScore = async (student_id) => {
  try {
    const { data: existingScores, error: existingScoreError } = await supabase
      .from("sessionquestion")
      .select("score")
      .eq("student_id", student_id)
      .order("date", { ascending: false })
      .limit(1);

    if (existingScoreError) throw existingScoreError;

    const existingScore = existingScores?.[0]; // Access the first element or null if array is empty

    const currentScore = existingScore?.score || 0;

    // console.log("existing score", currentScore);

    return {
      success: true,
      message: "Getting the current score successfully",
      data: currentScore,
    };
  } catch (error) {
    console.error("Error in getting score:", error.message || error);
    return {
      success: false,
      message: "Something went wrong while getting the score",
      data: null,
    };
  }
};

// your score
export const YourScore = async (student_id) => {
  try {
    if (!student_id) {
      return { success: false, message: "Missing student ID" };
    }

    const { data: scoreData, error: scoreError } = await supabase
      .from("sessionquestion") // ensure the table name matches exactly (case-sensitive)
      .select("score")
      .eq("student_id", student_id)
      // .order("id", { ascending: false }) // get latest inserted record
      .limit(1); // only the latest record

    if (scoreError) throw scoreError;

    const latestScore = scoreData?.[0]?.score ?? 0;

    return {
      success: true,
      message: "Latest score fetched successfully",
      data: latestScore,
    };
  } catch (error) {
    console.log("Error fetching latest score:", error);
    return { success: false, message: "Failed to fetch score", data: 0 };
  }
};

// get all correct ans and qus
export const getCorrectQuestionsByStudent = async (student_id, date) => {
  try {
    if (!student_id) {
      return { success: false, message: "Student ID is required" };
    }
    const { data, error } = await supabase
      .from("sessionquestion")
      .select(
        `
        is_correct,
        your_answer,
        date,
        questions (
          question_text,
          options,
          correct_answer,
          category,
          difficulty,
          explanation
        )
      `
      )
      .eq("student_id", student_id)
      .eq("date", date)
      .order("date", { ascending: false });

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error("Error fetching correct questions:", error.message);
    return { success: false, message: error.message };
  }
};

// Update Streak Controller
export const updateStreak = async (student_id) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    // if student has already played today
    const { data: todayData, error: todayError } = await supabase
      .from("sessionquestion")
      .select("id")
      .eq("student_id", student_id)
      .eq("date", today);

    if (todayError) throw todayError;

    if (todayData && todayData.length > 0) {
      return {
        success: true,
        message: "Already played today, streak unchanged",
      };
    }

    // Get the most recent session
    const { data: lastSession, error: lastSessionError } = await supabase
      .from("sessionquestion")
      .select("date")
      .eq("student_id", student_id)
      .order("date", { ascending: false })
      .limit(1)
      .single();

    if (lastSessionError && lastSessionError.code !== "PGRST116")
      throw lastSessionError;

    let newStreak = 1;

    if (lastSession) {
      const lastDate = new Date(lastSession.date);
      const diffDays = Math.floor(
        (new Date(today) - lastDate) / (1000 * 60 * 60 * 24)
      );

      if (diffDays === 1) {
        const { data: studentData, error: studentDataError } = await supabase
          .from("students")
          .select("streak_count")
          .eq("id", student_id)
          .single();

        if (studentDataError) throw studentDataError;

        newStreak = (studentData?.streak_count || 0) + 1;
      } else if (diffDays > 1) {
        // Missed one or more days → reset streak
        newStreak = 1;
      }
    }

    // Update the streak count in the students table
    const { error: updatingStreakError } = await supabase
      .from("students")
      .update({ streak_count: newStreak })
      .eq("id", student_id);

    if (updatingStreakError) throw updatingStreakError;

    return { success: true, message: "Streak updated", streak: newStreak };
  } catch (error) {
    console.error("Error updating streak:", error.message);
    return { success: false, message: error.message };
  }
};

// change user category Controller

// change difficult level controller
export const handleUpdateDifficulty = async (student_id, difficulty) => {
  try {
    const { data, error } = await supabase
      .from("students")
      .update({ difficulty })
      .eq("id", student_id);

    if (error) throw error;
    return {
      success: true,
      message: "User difficulty updated successfully",
      data,
    };
  } catch (error) {
    console.error("Error while updating difficulty:", error.message);
    return {
      success: false,
      message: "Failed to update difficulty",
    };
  }
};

// getcurrent Streak
export const getCurrentStreak = async (student_id) => {
  try {
    const { data: currentStreak, error: currentStreakError } = await supabase
      .from("students")
      .select("streak_count")
      .eq("id", student_id)
      .single();
    if (currentStreakError) throw currentStreakError;

    return {
      success: true,
      message: "current user streak ",
      data: currentStreak.streak_count,
    };
  } catch (error) {
    console.error("Error in getting streak:", error.message);
    return { success: false, message: error.message };
  }
};

export const getDayQuestionandAnswer = async (student_id) => {
  const today = new Date().toISOString().split("T")[0];

  try {
    if (!student_id) {
      return {
        success: false,
        message: "student id doenot match ",
      };
    }
    const { data: todayQuestion, error: todayQuestionError } = await supabase
      .from("sessionquestion")
      .select(
        `
    id,
    is_correct,
    score,
    your_answer,
    date,
    questions (
      id,
      question_text,
      options,
      correct_answer,
      category,
      difficulty,
      explanation
    )
  `
      )
      .eq("student_id", student_id)
      .eq("date", today);

    if (todayQuestionError) throw todayQuestionError;
    return {
      success: true,
      message: "all question you have answer today",
      data: todayQuestion,
    };
  } catch (error) {
    console.log("error while handling the today questions ", error.message);
    return {
      success: false,
      message: "error while fetching the today questions ",
    };
  }
};

export const updateUserData = async (id, name, difficulty, category) => {
  try {
    // Ensure category is always an array
    const categoryArray = Array.isArray(category) ? category : [category];

    const { data, error } = await supabase
      .from("students") // ✅ fixed typo: 'studemts' → 'students'
      .update({
        name,
        difficulty,
        category: categoryArray, // ✅ pass array directly
      })
      .eq("id", id)
      .select(); // optional: returns updated row

    if (error) throw error;

    return {
      success: true,
      message: "User data updated successfully.",
      data,
    };
  } catch (error) {
    console.error("Error while updating user data:", error.message);
    return {
      success: false,
      message: error.message || "Error while updating the user data",
    };
  }
};

// get correct answer count

export const getCorrectAnswerCount = async (student_id) => {
  try {
    const { data, error } = await supabase
      .from("sessionquestion")
      .select("is_correct", { count: "exact" })
      .eq("student_id", student_id)
      .eq("is_correct", true);
    if (error) throw error;
    return { success: true, data: data.length };
  } catch (error) {
    console.error("Error fetching correct answer count:", error.message);
    return { success: false, message: error.message };
  }
};

