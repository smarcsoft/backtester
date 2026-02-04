import { useState } from 'react';

export default function ThemeTree({ themes, selectedNodes, onSelectionChange }) {
  const [expandedNodes, setExpandedNodes] = useState(new Set());

  const toggleExpand = (nodeId, e) => {
    e.stopPropagation();
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  // Get all child node IDs recursively
  const getAllChildIds = (industry, supersector, sector) => {
    const childIds = [];

    if (!supersector) {
      // Get all supersectors, sectors, and subsectors under this industry
      Object.keys(themes[industry]?.supersectors || {}).forEach(ss => {
        childIds.push(`${industry}|${ss}`);
        Object.keys(themes[industry].supersectors[ss]?.sectors || {}).forEach(sec => {
          childIds.push(`${industry}|${ss}|${sec}`);
          Object.keys(themes[industry].supersectors[ss].sectors[sec]?.subsectors || {}).forEach(sub => {
            childIds.push(`${industry}|${ss}|${sec}|${sub}`);
          });
        });
      });
    } else if (!sector) {
      // Get all sectors and subsectors under this supersector
      Object.keys(themes[industry]?.supersectors[supersector]?.sectors || {}).forEach(sec => {
        childIds.push(`${industry}|${supersector}|${sec}`);
        Object.keys(themes[industry].supersectors[supersector].sectors[sec]?.subsectors || {}).forEach(sub => {
          childIds.push(`${industry}|${supersector}|${sec}|${sub}`);
        });
      });
    } else {
      // Get all subsectors under this sector
      Object.keys(themes[industry]?.supersectors[supersector]?.sectors[sector]?.subsectors || {}).forEach(sub => {
        childIds.push(`${industry}|${supersector}|${sector}|${sub}`);
      });
    }

    return childIds;
  };

  // Get immediate child IDs (not recursive)
  const getImmediateChildIds = (nodeId) => {
    const parts = nodeId.split('|');
    const [industry, supersector, sector] = parts;

    if (!supersector) {
      // Industry node - get supersectors
      return Object.keys(themes[industry]?.supersectors || {}).map(ss => `${industry}|${ss}`);
    } else if (!sector) {
      // Supersector node - get sectors
      return Object.keys(themes[industry]?.supersectors[supersector]?.sectors || {}).map(sec => `${industry}|${supersector}|${sec}`);
    } else {
      // Sector node - get subsectors
      return Object.keys(themes[industry]?.supersectors[supersector]?.sectors[sector]?.subsectors || {}).map(sub => `${industry}|${supersector}|${sector}|${sub}`);
    }
  };

  // Get parent node ID
  const getParentNodeId = (nodeId) => {
    const parts = nodeId.split('|');
    if (parts.length <= 1) return null; // Industry has no parent
    return parts.slice(0, -1).join('|');
  };

  // Update parent selection based on children
  const updateParentSelection = (newSelected, parentId) => {
    if (!parentId) return; // No parent to update

    const childIds = getImmediateChildIds(parentId);
    const allChildrenSelected = childIds.every(id => newSelected.has(id));
    const anyChildSelected = childIds.some(id => newSelected.has(id));

    if (allChildrenSelected && childIds.length > 0) {
      // All children are selected, so select the parent
      newSelected.add(parentId);
      // Recursively update grandparent
      const grandParentId = getParentNodeId(parentId);
      if (grandParentId) {
        updateParentSelection(newSelected, grandParentId);
      }
    } else if (!anyChildSelected || !allChildrenSelected) {
      // At least one child is not selected, so deselect the parent
      newSelected.delete(parentId);
      // Recursively update grandparent
      const grandParentId = getParentNodeId(parentId);
      if (grandParentId) {
        updateParentSelection(newSelected, grandParentId);
      }
    }
  };

  const handleToggle = (nodeId, e) => {
    e.stopPropagation();
    const newSelected = new Set(selectedNodes);
    const isCurrentlySelected = newSelected.has(nodeId);

    // Parse the node ID to get hierarchy level
    const parts = nodeId.split('|');
    const [industry, supersector, sector, subsector] = parts;

    // Check if this is a leaf node (subsector)
    const isLeafNode = !!subsector;

    if (isCurrentlySelected) {
      // Unselect this node
      newSelected.delete(nodeId);

      // Only unselect children if this is NOT a leaf node
      if (!isLeafNode) {
        const childIds = getAllChildIds(industry, supersector, sector);
        childIds.forEach(id => newSelected.delete(id));
      }

      // Update parent selection
      const parentId = getParentNodeId(nodeId);
      if (parentId) {
        updateParentSelection(newSelected, parentId);
      }
    } else {
      // Select this node
      newSelected.add(nodeId);

      // Only select children if this is NOT a leaf node
      if (!isLeafNode) {
        const childIds = getAllChildIds(industry, supersector, sector);
        childIds.forEach(id => newSelected.add(id));
      }

      // Update parent selection
      const parentId = getParentNodeId(nodeId);
      if (parentId) {
        updateParentSelection(newSelected, parentId);
      }
    }

    onSelectionChange(Array.from(newSelected));
  };

  // Check if a node is partially selected (some but not all children are selected)
  const isPartiallySelected = (nodeId) => {
    const childIds = getImmediateChildIds(nodeId);
    if (childIds.length === 0) return false;

    const selectedCount = childIds.filter(id => selectedNodes.includes(id)).length;
    return selectedCount > 0 && selectedCount < childIds.length;
  };

  const renderSubsector = (industry, supersector, sector, subsectorName, subsectorData, depth) => {
    const nodeId = `${industry}|${supersector}|${sector}|${subsectorName}`;
    const isSelected = selectedNodes.includes(nodeId);
    const companyCount = subsectorData.companies?.length || 0;

    return (
      <div key={nodeId} style={{ marginLeft: `${depth * 16}px` }} className="mb-0.5">
        <div
          className={`flex items-center px-3 py-1.5 rounded transition-all text-sm ${
            isSelected
              ? 'bg-primary-900/40 border-l-2 border-primary-500'
              : 'hover:bg-gray-700/30'
          }`}
        >
          {/* Leaf node - clicking anywhere selects */}
          <div
            onClick={(e) => handleToggle(nodeId, e)}
            className="flex items-center flex-1 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => {}}
              className="mr-2 h-3 w-3 rounded border-gray-600 pointer-events-none"
            />
            <span className="font-medium text-xs">{subsectorName}</span>
            <span className="text-xs text-gray-500 ml-2">({companyCount})</span>
          </div>
        </div>
      </div>
    );
  };

  const renderSector = (industry, supersector, sectorName, sectorData, depth) => {
    const nodeId = `${industry}|${supersector}|${sectorName}`;
    const isExpanded = expandedNodes.has(nodeId);
    const isSelected = selectedNodes.includes(nodeId);
    const isPartial = !isSelected && isPartiallySelected(nodeId);
    const hasChildren = Object.keys(sectorData.subsectors || {}).length > 0;

    return (
      <div key={nodeId} className="mb-0.5">
        <div style={{ marginLeft: `${depth * 16}px` }}>
          <div
            className={`flex items-center px-3 py-1.5 rounded transition-all text-sm ${
              isSelected
                ? 'bg-primary-900/40 border-l-2 border-primary-500'
                : isPartial
                ? 'bg-primary-900/20 border-l-2 border-primary-700'
                : 'hover:bg-gray-700/30'
            }`}
          >
            {/* Checkbox for selection */}
            <div
              onClick={(e) => handleToggle(nodeId, e)}
              className="flex items-center cursor-pointer"
            >
              <input
                type="checkbox"
                checked={isSelected}
                ref={(el) => {
                  if (el) el.indeterminate = isPartial;
                }}
                onChange={() => {}}
                className="mr-2 h-3 w-3 rounded border-gray-600 pointer-events-none"
              />
            </div>
            {/* Label for expansion - only clickable if has children */}
            <div
              onClick={hasChildren ? (e) => toggleExpand(nodeId, e) : undefined}
              className={`flex items-center flex-1 ${hasChildren ? 'cursor-pointer' : ''}`}
            >
              {hasChildren && (
                <span className="mr-1.5 text-gray-400 text-xs w-3">
                  {isExpanded ? '▼' : '▶'}
                </span>
              )}
              {!hasChildren && <span className="mr-1.5 w-3"></span>}
              <span className="font-medium text-xs">{sectorName}</span>
            </div>
          </div>
        </div>
        {isExpanded && hasChildren && (
          <div className="mt-0.5">
            {Object.entries(sectorData.subsectors).map(([subsectorName, subsectorData]) =>
              renderSubsector(industry, supersector, sectorName, subsectorName, subsectorData, depth + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  const renderSupersector = (industry, supersectorName, supersectorData, depth) => {
    const nodeId = `${industry}|${supersectorName}`;
    const isExpanded = expandedNodes.has(nodeId);
    const isSelected = selectedNodes.includes(nodeId);
    const isPartial = !isSelected && isPartiallySelected(nodeId);
    const hasChildren = Object.keys(supersectorData.sectors || {}).length > 0;

    return (
      <div key={nodeId} className="mb-1">
        <div style={{ marginLeft: `${depth * 16}px` }}>
          <div
            className={`flex items-center px-3 py-2 rounded transition-all ${
              isSelected
                ? 'bg-primary-900/40 border-l-2 border-primary-500'
                : isPartial
                ? 'bg-primary-900/20 border-l-2 border-primary-700'
                : 'hover:bg-gray-700/30'
            }`}
          >
            {/* Checkbox for selection */}
            <div
              onClick={(e) => handleToggle(nodeId, e)}
              className="flex items-center cursor-pointer"
            >
              <input
                type="checkbox"
                checked={isSelected}
                ref={(el) => {
                  if (el) el.indeterminate = isPartial;
                }}
                onChange={() => {}}
                className="mr-2 h-3.5 w-3.5 rounded border-gray-600 pointer-events-none"
              />
            </div>
            {/* Label for expansion */}
            <div
              onClick={hasChildren ? (e) => toggleExpand(nodeId, e) : undefined}
              className={`flex items-center flex-1 ${hasChildren ? 'cursor-pointer' : ''}`}
            >
              {hasChildren && (
                <span className="mr-2 text-gray-400 text-sm w-3">
                  {isExpanded ? '▼' : '▶'}
                </span>
              )}
              {!hasChildren && <span className="mr-2 w-3"></span>}
              <span className="font-semibold text-sm text-primary-300">{supersectorName}</span>
            </div>
          </div>
        </div>
        {isExpanded && hasChildren && (
          <div className="mt-0.5">
            {Object.entries(supersectorData.sectors).map(([sectorName, sectorData]) =>
              renderSector(industry, supersectorName, sectorName, sectorData, depth + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  const renderIndustry = (industryName, industryData) => {
    const nodeId = industryName;
    const isExpanded = expandedNodes.has(nodeId);
    const isSelected = selectedNodes.includes(nodeId);
    const isPartial = !isSelected && isPartiallySelected(nodeId);
    const hasChildren = Object.keys(industryData.supersectors || {}).length > 0;

    return (
      <div key={nodeId} className="mb-2 border border-gray-700 rounded-lg p-2">
        <div
          className={`flex items-center px-3 py-2 rounded transition-all ${
            isSelected
              ? 'bg-primary-900/40 border-l-2 border-primary-500'
              : isPartial
              ? 'bg-primary-900/20 border-l-2 border-primary-700'
              : 'hover:bg-gray-700/30'
          }`}
        >
          {/* Checkbox for selection */}
          <div
            onClick={(e) => handleToggle(nodeId, e)}
            className="flex items-center cursor-pointer"
          >
            <input
              type="checkbox"
              checked={isSelected}
              ref={(el) => {
                if (el) el.indeterminate = isPartial;
              }}
              onChange={() => {}}
              className="mr-2 h-4 w-4 rounded border-gray-600 pointer-events-none"
            />
          </div>
          {/* Label for expansion */}
          <div
            onClick={hasChildren ? (e) => toggleExpand(nodeId, e) : undefined}
            className={`flex items-center flex-1 ${hasChildren ? 'cursor-pointer' : ''}`}
          >
            {hasChildren && (
              <span className="mr-2 text-gray-400 w-4">
                {isExpanded ? '▼' : '▶'}
              </span>
            )}
            {!hasChildren && <span className="mr-2 w-4"></span>}
            <span className="font-bold text-primary-400">{industryName}</span>
          </div>
        </div>
        {isExpanded && hasChildren && (
          <div className="mt-1">
            {Object.entries(industryData.supersectors).map(([supersectorName, supersectorData]) =>
              renderSupersector(industryName, supersectorName, supersectorData, 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-1">
      {Object.entries(themes).map(([industryName, industryData]) =>
        renderIndustry(industryName, industryData)
      )}
    </div>
  );
}
