package com.example.surveyvotehub.model;

import java.util.ArrayList;
import java.util.List;

public class Poll {
    private Long id;
    private String title;
    private List<Question> questions = new ArrayList<>();

    public Poll() {
    }

    public Poll(Long id, String title, List<QuestionRequest> questionRequests) {
        this.id = id;
        this.title = title;

        for (QuestionRequest questionRequest : questionRequests) {
            this.questions.add(new Question(questionRequest.text(), questionRequest.options()));
        }
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public List<Question> getQuestions() {
        return questions;
    }

    public void submitAnswers(List<Integer> answers) {
        for (int i = 0; i < answers.size() && i < questions.size(); i++) {
            questions.get(i).vote(answers.get(i));
        }
    }

    public static class Question {
        private String text;
        private List<Option> options = new ArrayList<>();

        public Question() {
        }

        public Question(String text, List<String> optionTexts) {
            this.text = text;

            for (String optionText : optionTexts) {
                this.options.add(new Option(optionText, 0));
            }
        }

        public String getText() {
            return text;
        }

        public List<Option> getOptions() {
            return options;
        }

        public void vote(int optionIndex) {
            if (optionIndex >= 0 && optionIndex < options.size()) {
                options.get(optionIndex).votes++;
            }
        }
    }

    public static class Option {
        private String text;
        private int votes;

        public Option() {
        }

        public Option(String text, int votes) {
            this.text = text;
            this.votes = votes;
        }

        public String getText() {
            return text;
        }

        public int getVotes() {
            return votes;
        }
    }

    public record QuestionRequest(String text, List<String> options) {
    }
}
