import { Colors } from '@/Color';
import { UNITS } from '@/constantes/Categorie';
import { Check, ChevronDown, X } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface UnitPickerProps {
  selectedUnit: string;
  onUnitSelect: (unit: string) => void;
  style?: any;
}

const { height: screenHeight } = Dimensions.get('window');

export function UnitPicker({ selectedUnit, onUnitSelect, style }: UnitPickerProps) {
  const [isVisible, setIsVisible] = useState(false);

  const handleUnitSelect = (unit: string) => {
    onUnitSelect(unit);
    setIsVisible(false);
  };

  const selectedUnitData = UNITS.find(unit => unit.value === selectedUnit);

  // Grouper les unités par catégorie
  const groupedUnits = UNITS.reduce((acc, unit) => {
    if (!acc[unit.category]) {
      acc[unit.category] = [];
    }
    acc[unit.category].push(unit);
    return acc;
  }, {} as Record<string, typeof UNITS>);

  return (
    <>
      <TouchableOpacity
        style={[styles.unitSelector, style]}
        onPress={() => setIsVisible(true)}
      >
        <Text style={styles.unitText} numberOfLines={1}>
          {selectedUnitData?.label || selectedUnit}
        </Text>
        <ChevronDown size={16} color={Colors.gray[400]} />
      </TouchableOpacity>

      <Modal
        visible={isVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Choisir une unité</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setIsVisible(false)}
              >
                <X size={24} color={Colors.gray[600]} />
              </TouchableOpacity>
            </View>

            {/* Units List */}
            <ScrollView style={styles.unitsList} showsVerticalScrollIndicator={false}>
              {Object.entries(groupedUnits).map(([category, units]) => (
                <View key={category} style={styles.categorySection}>
                  <Text style={styles.categoryTitle}>{category}</Text>
                  
                  {units.map((unit) => (
                    <TouchableOpacity
                      key={unit.value}
                      style={[
                        styles.unitOption,
                        selectedUnit === unit.value && styles.unitOptionSelected
                      ]}
                      onPress={() => handleUnitSelect(unit.value)}
                    >
                      <View style={styles.unitOptionContent}>
                        <View>
                          <Text style={[
                            styles.unitOptionText,
                            selectedUnit === unit.value && styles.unitOptionTextSelected
                          ]}>
                            {unit.label}
                          </Text>
                          <Text style={styles.unitOptionValue}>({unit.value})</Text>
                        </View>
                        
                        {selectedUnit === unit.value && (
                          <View style={styles.checkIcon}>
                            <Check size={20} color={Colors.primary} />
                          </View>
                        )}
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              ))}
            </ScrollView>

            {/* Quick Actions */}
            <View style={styles.quickActions}>
              <Text style={styles.quickActionsTitle}>Unités courantes</Text>
              <View style={styles.quickUnits}>
                {['g', 'ml', 'c. à soupe', 'pièce'].map((unit) => (
                  <TouchableOpacity
                    key={unit}
                    style={[
                      styles.quickUnit,
                      selectedUnit === unit && styles.quickUnitSelected
                    ]}
                    onPress={() => handleUnitSelect(unit)}
                  >
                    <Text style={[
                      styles.quickUnitText,
                      selectedUnit === unit && styles.quickUnitTextSelected
                    ]}>
                      {unit}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  unitSelector: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.gray[200],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minWidth: 100,
  },
  unitText: {
    fontSize: 14,
    color: Colors.gray[700],
    flex: 1,
    marginRight: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: screenHeight * 0.8,
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.black,
  },
  closeButton: {
    padding: 4,
  },
  unitsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  categorySection: {
    marginVertical: 16,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  unitOption: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  unitOptionSelected: {
    backgroundColor: Colors.primary + '10',
    borderColor: Colors.primary,
  },
  unitOptionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  unitOptionText: {
    fontSize: 16,
    color: Colors.black,
    fontWeight: '500',
  },
  unitOptionTextSelected: {
    color: Colors.primary,
  },
  unitOptionValue: {
    fontSize: 12,
    color: Colors.gray[500],
    marginTop: 2,
  },
  checkIcon: {
    backgroundColor: Colors.primary + '20',
    borderRadius: 12,
    padding: 4,
  },
  quickActions: {
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
  },
  quickActionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.gray[600],
    marginBottom: 12,
  },
  quickUnits: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickUnit: {
    backgroundColor: Colors.gray[100],
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  quickUnitSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  quickUnitText: {
    fontSize: 14,
    color: Colors.gray[700],
    fontWeight: '500',
  },
  quickUnitTextSelected: {
    color: Colors.white,
  },
});