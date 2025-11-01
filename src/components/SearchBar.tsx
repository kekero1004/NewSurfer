import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {Searchbar, Chip, IconButton, useTheme} from 'react-native-paper';

interface SearchBarProps {
  onSearch: (keywords: string[]) => void;
  onClear?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({onSearch, onClear}) => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [keywords, setKeywords] = useState<string[]>([]);

  const handleAddKeyword = () => {
    if (searchQuery.trim() && keywords.length < 10) {
      const newKeywords = [...keywords, searchQuery.trim()];
      setKeywords(newKeywords);
      setSearchQuery('');
      onSearch(newKeywords);
    }
  };

  const handleRemoveKeyword = (index: number) => {
    const newKeywords = keywords.filter((_, i) => i !== index);
    setKeywords(newKeywords);
    onSearch(newKeywords);

    if (newKeywords.length === 0 && onClear) {
      onClear();
    }
  };

  const handleClearAll = () => {
    setKeywords([]);
    setSearchQuery('');
    if (onClear) {
      onClear();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="키워드 입력 (최대 10개)"
          onChangeText={setSearchQuery}
          value={searchQuery}
          onSubmitEditing={handleAddKeyword}
          onIconPress={handleAddKeyword}
          style={styles.searchbar}
          inputStyle={styles.searchInput}
        />
        {keywords.length > 0 && (
          <IconButton
            icon="close-circle"
            size={24}
            onPress={handleClearAll}
            iconColor={theme.colors.error}
          />
        )}
      </View>

      {keywords.length > 0 && (
        <View style={styles.chipsContainer}>
          {keywords.map((keyword, index) => (
            <Chip
              key={index}
              mode="flat"
              onClose={() => handleRemoveKeyword(index)}
              style={styles.chip}
              textStyle={styles.chipText}>
              {keyword}
            </Chip>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchbar: {
    flex: 1,
    elevation: 2,
  },
  searchInput: {
    fontSize: 14,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
  chip: {
    marginRight: 6,
    marginBottom: 6,
  },
  chipText: {
    fontSize: 13,
  },
});
