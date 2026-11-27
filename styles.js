import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const colors = {
  bgDark: '#0A0E17',
  cardDark: '#161F30',
  accentTeal: '#14B8A6',
  accentAmber: '#F59E0B',
  accentIndigo: '#6366F1',
  textPrimary: '#F8FAFC',
  textSecondary: '#64748B',
  border: '#24334D',
  error: '#EF4444',
  success: '#22C55E'
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgDark,
  },
  innerContainer: {
    padding: 16,
    flex: 1,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  card: {
    backgroundColor: colors.cardDark,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    backgroundColor: colors.bgDark,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    color: colors.textPrimary,
    fontSize: 15,
    marginBottom: 12,
  },
  buttonPrimary: {
    backgroundColor: colors.accentTeal,
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.bgDark,
    fontSize: 15,
    fontWeight: '700',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: colors.textSecondary,
  },
  // KANBAN MATRIX LAYOUT STYLES
  kanbanScroll: {
    flex: 1,
    marginTop: 8,
  },
  columnContainer: {
    width: width * 0.78,
    marginRight: 14,
    backgroundColor: '#0F172A',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    maxHeight: '90%',
  },
  columnHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  columnTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  columnCountBadge: {
    backgroundColor: colors.cardDark,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  columnCountText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  taskCard: {
    backgroundColor: colors.cardDark,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  taskTitle: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  taskAssignee: {
    color: colors.textSecondary,
    fontSize: 11,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
  }
});