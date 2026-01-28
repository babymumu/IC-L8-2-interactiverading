import { StoryNode } from './types';

// VOCABULARY CHECKLIST (Internal Reference):
// People: Wang Peng, Li You, Bai Ying'ai, Gao Wenzhong, Gao Xiaoyin
// Places: Dorm (Sushe), Library (Tushuguan), Classroom (Jiaoshi), Home (Jia)
// Items: Diary (Riji), Computer (Diannao), Photo (Zhaopian), Coffee (Kafei)
// Verbs: Look (Kan), Find (Zhao), Call (Da Dianhua), Ask (Wen)

export const storyNodes: Record<string, StoryNode> = {
  start: {
    id: 'start',
    text: `今天是星期四。早上好。
你在宿舍。
你起床，可是你的日记不见了！
你看电脑。电脑上有一个字："图书馆"。`,
    choices: [
      { text: "A: 去图书馆", nextNodeId: 'library_entry' },
      { text: "B: 给王朋打电话", nextNodeId: 'call_wang' },
    ],
  },
  call_wang: {
    id: 'call_wang',
    text: `你给王朋打电话。
电话里没人说话，只有音乐。
这很有意思。
你也觉得王朋很忙。`,
    choices: [
      { text: "A: 去图书馆", nextNodeId: 'library_entry' },
      { text: "B: 睡觉", nextNodeId: 'sleep_fail' },
    ],
  },
  sleep_fail: {
    id: 'sleep_fail',
    text: `你睡觉了。
可是，你的日记还是不见。
这不是一个好侦探 (zhēntàn - detective) 做的事儿！
(Try again)`,
    choices: [
      { text: "A: 起床，去图书馆", nextNodeId: 'library_entry' },
    ],
  },
  library_entry: {
    id: 'library_entry',
    text: `你到了图书馆。
图书馆很大，书很多。
你看到李友。
李友正在喝咖啡。她看你，可是不说话。`,
    choices: [
      { text: "A: 问李友：你知道我的日记在哪儿吗？", nextNodeId: 'ask_liyou' },
      { text: "B: 找高文中", nextNodeId: 'find_gao' },
    ],
  },
  ask_liyou: {
    id: 'ask_liyou',
    text: `李友说：“对不起，我很忙。”
李友给了你一张纸。
纸上写："去王朋的家。"
你觉得奇怪 (qíguài - strange)。`,
    itemReceived: "一张纸",
    choices: [
      { text: "A: 去王朋的家", nextNodeId: 'wang_house' },
      { text: "B: 回宿舍", nextNodeId: 'dorm_return' },
    ],
  },
  find_gao: {
    id: 'find_gao',
    text: `你没找到高文中。
可是，你看到了高小音。
高小音说：“去王朋的家。现在！”`,
    choices: [
      { text: "A: 去王朋的家", nextNodeId: 'wang_house' },
      { text: "B: 问高小音：为什么？", nextNodeId: 'ask_why_gao' },
    ],
  },
  ask_why_gao: {
    id: 'ask_why_gao',
    text: `高小音笑 (xiào - smile) 了。
她说：“是一个秘密 (mìmì - secret)。”
她不说了。`,
    choices: [
      { text: "A: 去王朋的家", nextNodeId: 'wang_house' },
    ],
  },
  dorm_return: {
    id: 'dorm_return',
    text: `你回宿舍了。
没人。
电脑上现在说："快去王朋的家！"`,
    choices: [
      { text: "A: 去王朋的家", nextNodeId: 'wang_house' },
    ],
  },
  wang_house: {
    id: 'wang_house',
    text: `你到了王朋的家。
高文中、白英爱和李友都在那儿。
他们说：“进来，进来！”
房间很暗 (àn - dark)。`,
    choices: [
      { text: "A: 进去", nextNodeId: 'climax' },
      { text: "B: 说：我的日记呢？", nextNodeId: 'climax_ask' },
    ],
  },
  climax_ask: {
    id: 'climax_ask',
    text: `王朋说：“日记在这儿。”
他给你你的日记。
但是，请你看一下里面。`,
    choices: [
      { text: "A: 看日记", nextNodeId: 'twist_ending' },
    ],
  },
  climax: {
    id: 'climax',
    text: `你进来了。
大家说：“生日快乐 (kuàilè - happy)！”
你忘了 (wàngle - forgot) 吗？今天是你的生日！`,
    choices: [
      { text: "A: 找日记", nextNodeId: 'twist_ending' },
    ],
  },
  twist_ending: {
    id: 'twist_ending',
    text: `你的日记在桌子上。
你打开日记。
里面有一张照片。
是你和朋友们的照片。
王朋说：“我们拿了日记，因为我们要给你照片。”
你现在很高兴。
(Ending)`,
    itemReceived: "照片",
    isEnding: true,
    choices: [],
  },
};