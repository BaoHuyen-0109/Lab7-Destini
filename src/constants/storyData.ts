import { Story } from '../models/Story';

/**
 * Branching Vietnamese story graph for Lab 7: Destini (indices 0..5).
 */
export const STORY_DATA: readonly Story[] = [
  new Story({
    storyTitle:
      'Xe của bạn bị xẹp lốp trên một con đường vắng. Bạn quyết định đi nhờ xe. Một chiếc xe tải màu gỉ sét dừng lại bên cạnh bạn. Một người đàn ông với đôi mắt vô hồn mở cửa xe và hỏi: "Cần đi nhờ không?"',
    choice1: 'Đồng ý đi nhờ. Cảm ơn vì sự giúp đỡ!',
    choice2: 'Khoan đã, tốt hơn là tôi nên hỏi anh ta trước xem anh ta có phải là kẻ giết người không?',
    nextStory1: 2,
    nextStory2: 1,
  }),
  new Story({
    storyTitle: 'Anh ta gật đầu chậm rãi, không hề nao núng trước câu hỏi đó.',
    choice1: 'Ít ra anh ta cũng thật thà. Tôi sẽ leo lên xe.',
    choice2: 'Khoan đã, tôi biết cách tự thay lốp xe.',
    nextStory1: 2,
    nextStory2: 3,
  }),
  new Story({
    storyTitle:
      'Khi xe bắt đầu lăn bánh, người lạ mặt bắt đầu kể về mối quan hệ với mẹ anh ta. Anh ta ngày càng trở nên tức giận hơn. Anh ta bảo bạn mở ngăn đựng đồ phía trước. Bên trong, bạn thấy một con dao dính máu, hai ngón tay bị chặt đứt và một cuộn băng cassette của Elton John. Anh ta với tay về phía ngăn đựng đồ.',
    choice1: 'Tôi thích Elton John lắm! Đưa cho anh ta cuộn băng cassette.',
    choice2: 'Hoặc là anh ta hoặc là tôi! Lấy con dao và đâm anh ta.',
    nextStory1: 5,
    nextStory2: 4,
  }),
  new Story({
    storyTitle:
      'Cái gì? Thật là một cái kết hụt hẫng! Bạn có biết tai nạn giao thông là nguyên nhân gây tử vong do tai nạn đứng thứ hai đối với hầu hết các nhóm tuổi trưởng thành không?',
    choice1: 'Bắt đầu lại',
    choice2: '',
    nextStory1: 0,
    nextStory2: 0,
  }),
  new Story({
    storyTitle:
      'Khi chiếc xe đâm xuyên qua lan can và lao thẳng xuống những mỏm đá lởm chởm phía dưới, bạn chợt suy ngẫm về sự dại dột của việc đâm một người đang cầm lái chiếc xe mà bạn đang ngồi trên đó.',
    choice1: 'Bắt đầu lại',
    choice2: '',
    nextStory1: 0,
    nextStory2: 0,
  }),
  new Story({
    storyTitle:
      'Bạn kết thân với kẻ sát nhân khi cùng nghêu ngao hát "Can you feel the love tonight". Anh ta thả bạn xuống thị trấn kế tiếp. Trước khi rời đi, anh ta hỏi bạn có biết chỗ nào tốt để phi tang xác không. Bạn trả lời: "Thử ra bến tàu xem".',
    choice1: 'Bắt đầu lại',
    choice2: '',
    nextStory1: 0,
    nextStory2: 0,
  }),
];

export const ENDING_STORY_INDICES: readonly number[] = [3, 4, 5];
