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

    public Poll createPoll(String title, List<Poll.QuestionRequest> questions) {
        Poll poll = new Poll(nextId++, title, questions);
        polls.add(poll);
        return poll;
    }

    public Poll submitAnswers(Long pollId, List<Integer> answers) {
        Poll poll = findPollById(pollId);
        poll.submitAnswers(answers);
        return poll;
    }

    private Poll findPollById(Long pollId) {
        return polls.stream()
                .filter(item -> item.getId().equals(pollId))
                .findFirst()
                .orElseThrow();
    }
}
