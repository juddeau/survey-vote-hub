package com.example.surveyvotehub.service;

import com.example.surveyvotehub.model.Poll;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class PollService {
    private final List<Poll> polls = new ArrayList<>();
    private long nextId = 1;

    public List<Poll> getAllPolls() {
        return polls;
    }

    public Poll createPoll(String title, List<String> options) {
        Poll poll = new Poll(nextId++, title, options);
        polls.add(poll);
        return poll;
    }

    public Poll vote(Long pollId, int optionIndex) {
        Poll poll = polls.stream()
                .filter(item -> item.getId().equals(pollId))
                .findFirst()
                .orElseThrow();

        poll.vote(optionIndex);
        return poll;
    }
}
