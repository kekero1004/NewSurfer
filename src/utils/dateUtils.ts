/**
 * 날짜 유틸리티 함수
 */

/**
 * 날짜를 상대적인 시간으로 포맷팅
 */
export const formatRelativeDate = (dateString?: string): string => {
  if (!dateString) return '';

  try {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return '방금 전';
    if (minutes < 60) return `${minutes}분 전`;
    if (hours < 1) return '1시간 전';
    if (hours < 24) return `${hours}시간 전`;
    if (days === 1) return '어제';
    if (days < 7) return `${days}일 전`;

    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch (error) {
    console.error('[formatRelativeDate] Error:', error);
    return '';
  }
};

/**
 * 날짜를 전체 형식으로 포맷팅
 */
export const formatFullDate = (dateString?: string): string => {
  if (!dateString) return '';

  try {
    const date = new Date(dateString);
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch (error) {
    console.error('[formatFullDate] Error:', error);
    return '';
  }
};

/**
 * ISO 날짜 문자열로 변환
 */
export const toISOString = (date: Date): string => {
  return date.toISOString();
};

/**
 * N일 전 날짜 가져오기
 */
export const getDaysAgo = (days: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};
