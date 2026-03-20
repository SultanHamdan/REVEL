/**
 * =============================================================================
 * STUDENT SELECTOR COMPONENT
 * =============================================================================
 * 
 * Modal for selecting a student to assign a test.
 * 
 * Props:
 * - isOpen: Whether modal is visible
 * - onClose: Function to close modal
 * - onSelect: Function called when a student is selected
 * - students: Array of student objects
 * - loading: Loading state
 */

import React, { useState, useMemo } from 'react';
import { FiSearch, FiUser } from 'react-icons/fi';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Loading from '../common/Loading';
import EmptyState from '../common/EmptyState';
import { getInitials } from '../../utils/helpers';

const StudentSelector = ({ 
  isOpen, 
  onClose, 
  onSelect, 
  students = [], 
  loading = false 
}) => {
  // Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Filter students based on search
  const filteredStudents = useMemo(() => {
    if (!searchTerm) return students;
    
    const term = searchTerm.toLowerCase();
    return students.filter(student => 
      student.fullName.toLowerCase().includes(term) ||
      student.email.toLowerCase().includes(term)
    );
  }, [students, searchTerm]);

  // Handle student selection
  const handleSelect = () => {
    if (selectedStudent) {
      onSelect(selectedStudent);
      setSelectedStudent(null);
      setSearchTerm('');
      onClose();
    }
  };

  // Reset on close
  const handleClose = () => {
    setSearchTerm('');
    setSelectedStudent(null);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Assign Test to Student"
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handleSelect}
            disabled={!selectedStudent}
          >
            Assign Test
          </Button>
        </>
      }
    >
      {/* Search input */}
      <div style={{ marginBottom: 'var(--spacing-4)', position: 'relative' }}>
        <FiSearch 
          style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
          }}
        />
        <input
          type="text"
          placeholder="Search students by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-input"
          style={{ paddingLeft: '40px' }}
        />
      </div>

      {/* Student list */}
      {loading ? (
        <Loading text="Loading students..." />
      ) : filteredStudents.length === 0 ? (
        <EmptyState
          icon={FiUser}
          title="No students found"
          description={searchTerm ? "Try a different search term" : "No students are registered"}
        />
      ) : (
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 'var(--spacing-2)',
          maxHeight: '400px',
          overflowY: 'auto',
        }}>
          {filteredStudents.map(student => (
            <div
              key={student.id}
              onClick={() => setSelectedStudent(student)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-3)',
                padding: 'var(--spacing-3)',
                borderRadius: 'var(--border-radius-lg)',
                border: `2px solid ${selectedStudent?.id === student.id 
                  ? 'var(--color-primary-600)' 
                  : 'var(--border-color)'}`,
                backgroundColor: selectedStudent?.id === student.id 
                  ? 'var(--color-primary-50)' 
                  : 'var(--bg-primary)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              {/* Avatar */}
              <div className="avatar avatar-md">
                {getInitials(student.fullName)}
              </div>

              {/* Student info */}
              <div style={{ flex: 1 }}>
                <p style={{ 
                  fontWeight: 'var(--font-weight-medium)',
                  color: 'var(--text-primary)',
                  marginBottom: '2px',
                }}>
                  {student.fullName}
                </p>
                <p style={{ 
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--text-tertiary)',
                }}>
                  {student.email}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
};

export default StudentSelector;