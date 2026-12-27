# These prompts are decisions made with hands on the job, not a conversation.
edit(1654,"if(l.ask&&!q.partner)return 'duet';", "if(l.ask&&!q.partner&&l.dish239==null&&!l.bench240)return 'duet';")
edit(1889,"if(q.live?.ask&&!q.live.remote){if(mate&&!bend)","if(q.live?.ask&&!q.live.remote&&q.live.dish239==null&&!q.live.bench240){if(mate&&!bend)")
