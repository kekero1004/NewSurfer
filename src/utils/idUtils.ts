/**
 * 고유 ID 생성 유틸리티
 */

/**
 * UUID v4 생성 (간단한 구현)
 */
const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

/**
 * 뉴스 기사용 고유 ID 생성
 * @param source - 뉴스 소스 (naver, google, daum)
 * @param keyword - 검색 키워드
 * @param index - 배열 인덱스
 */
export const generateArticleId = (
  source: string,
  keyword: string,
  index: number,
): string => {
  const timestamp = Date.now();
  const uuid = generateUUID().split('-')[0]; // 첫 8자리만 사용
  return `${source}-${keyword}-${index}-${timestamp}-${uuid}`;
};

/**
 * 북마크용 고유 ID 생성
 */
export const generateBookmarkId = (): string => {
  return `bookmark-${generateUUID()}`;
};

/**
 * 검색 히스토리용 고유 ID 생성
 */
export const generateSearchId = (): string => {
  return `search-${Date.now()}-${generateUUID().split('-')[0]}`;
};
