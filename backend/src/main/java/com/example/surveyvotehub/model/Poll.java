package com.example.surveyvotehub.model;

import java.util.ArrayList;
import java.util.List;

public class Poll {
    private Long id;
    private String title;
    private List<Option> options = new ArrayList<>();

    public Poll() {
    }

    public Poll(Long id, String title, List<String> optionTexts) {
        this.id = id;
        this.title = title;
        for (String text : optionTexts) {
            this.options.add(new Option(text, 0));
        }
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public List<Option> getOptions() {
        return options;
    }

    public void vote(int optionIndex) {
        if (optionIndex >= 0 && optionIndex < options.size()) {
            options.get(optionIndex).votes++;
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
}
