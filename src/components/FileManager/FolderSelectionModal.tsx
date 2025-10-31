import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Folder, CheckCircle, X, FileText } from 'lucide-react';
import { UserFolder, SavedFile } from './FileManager';
import FolderTree from './FolderTree';

interface FolderSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFolder: (folder: UserFolder | null) => void;
  files: SavedFile[] | File[];
  folders: UserFolder[];
  loading: boolean;
}

const FolderSelectionModal: React.FC<FolderSelectionModalProps> = ({
  isOpen,
  onClose,
  onSelectFolder,
  files,
  folders,
  loading
}) => {
  const [selectedFolder, setSelectedFolder] = useState<UserFolder | null>(null);
  const [portalRoot, setPortalRoot] = React.useState<HTMLElement | null>(null);

  React.useEffect(() => {
    const root = document.getElementById('root') || document.body;
    setPortalRoot(root);
  }, []);


  if (!isOpen || !portalRoot) {
    return null;
  }

  const handleConfirm = () => {
    onSelectFolder(selectedFolder);
  };

  const modalContent = (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-xl">
        {/* Header */}
        <div className="px-6 py-4 bg-green-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Folder className="h-6 w-6" />
              <div>
                <h3 className="text-lg font-semibold">Select Folder for Files</h3>
                <p className="text-green-100 text-sm">Choose where to save your uploaded files</p>
              </div>
            </div>
            <button
              onClick={onClose}
              disabled={loading}
              className="p-2 text-green-100 hover:text-white hover:bg-green-700 rounded transition-colors disabled:opacity-50"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Files to be assigned */}
        <div className="px-6 py-4 bg-green-50 border-b border-green-200">
          <h4 className="font-medium text-green-900 mb-3">Files to be organized ({files.length}):</h4>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {files.map((file, index) => (
              <div key={file.id || `temp-${index}`} className="flex items-center space-x-2 text-sm">
                <FileText className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span className="text-green-800 truncate">{file.name}</span>
                <span className="text-green-600 text-xs">
                  Selected: {selectedFolder ? selectedFolder.name : 'All Files (Root)'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Folder Selection */}
        <div className="flex h-96">
          {/* Folder Tree */}
          <div className="w-full p-6">
            <div className="mb-4">
              <h4 className="font-medium text-gray-900 mb-2">Select Destination Folder:</h4>
              <p className="text-sm text-gray-600">
                Choose a folder to organize your files. You can also select "All Files" to save to the root folder.
              </p>
            </div>

            {selectedFolder && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-2 text-green-800">
                  <CheckCircle className="h-4 w-4" />
                  <span className="font-medium">
                    Selected: {selectedFolder ? selectedFolder.name : 'All Files (Root)'}
                  </span>
                </div>
                {selectedFolder && (
                  <div className="text-xs text-green-600 mt-1">
                    Path: {selectedFolder.path}
                  </div>
                )}
              </div>
            )}

            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 max-h-64 overflow-y-auto">
              <FolderTree
                folders={folders}
                currentFolder={selectedFolder}
                onFolderSelect={setSelectedFolder}
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              {selectedFolder 
                ? `Files will be saved to: ${selectedFolder.name}`
                : 'Files will be saved to: All Files (Root)'
              }
            </div>
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                disabled={loading}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={loading}
                className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors font-medium"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <CheckCircle className="h-4 w-4" />
                )}
                <span>{loading ? 'Assigning...' : 'Assign to Folder'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, portalRoot);
};

export default FolderSelectionModal;