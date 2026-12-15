"use client";
import React, { useState, useEffect } from 'react';
import { FIXTURES, ICONS, stageIconKey, type Fixture } from "../app/fixtures";
import { STAGE_ICON_CATEGORIES } from "../packages/stagekit/src/icons";

const iconUrl = (key: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(ICONS[key] ?? "")}`;

// Ícone via lib CSS StageKit (classes .sk-*, em public/stagekit/stagekit.css).
const FixtureIcon = ({ fixture, size }: { fixture: Fixture; size: number }) => (
  <i
    className={`sk sk-${stageIconKey(fixture.icon)}`}
    role="img"
    aria-label={fixture.name}
    style={{ "--sk-size": `${size}px`, pointerEvents: "none" } as React.CSSProperties}
  />
);

const fixtureMeta = (fixture: Fixture) => {
  if (fixture.id === "vara") return "estrutura para pendurar";
  if (fixture.category === "luz") {
    return `${fixture.defaultMode} • ${fixture.powerW || 0}W`;
  }
  return fixture.powerW ? `${fixture.powerW}W` : "sem consumo";
};

interface LibraryProps {
  onSizeChange: (size: number) => void;
  onAddItem: (fixture: Fixture, groupId: string | null) => void;
  onRemoveSelected: () => void;
  onAutoPatch: () => void;
  onAddGroup: (name: string) => void;
  groups: { id: string; name: string }[];
  selectedGroup: string | null;
  setSelectedGroup: (id: string | null) => void;
  onCloseSidebar?: () => void; // New prop to close sidebar during drag
}

export function Library({
  onSizeChange,
  onAddItem,
  onRemoveSelected,
  onAutoPatch,
  onAddGroup,
  groups,
  selectedGroup,
  setSelectedGroup,
  onCloseSidebar,
}: LibraryProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [groupsOpen, setGroupsOpen] = useState(true);
  const [itemsOpen, setItemsOpen] = useState(true);
  const [actionsOpen, setActionsOpen] = useState(false);
  const [draggingFixture, setDraggingFixture] = useState<Fixture | null>(null);
  const [touchDragPosition, setTouchDragPosition] = useState<{x: number, y: number} | null>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleTouchStart = (e: React.TouchEvent, fixture: Fixture) => {
    if (!isMobile) return;
    console.log('Touch start on fixture:', fixture.name);
    const touch = e.touches[0];
    setDraggingFixture(fixture);
    setTouchDragPosition({ x: touch.clientX, y: touch.clientY });
    
    // Close sidebar to remove backdrop - this fixes "Element at point: DIV mobile-backdrop"
    if (onCloseSidebar) {
      setTimeout(() => onCloseSidebar(), 100); // Small delay to let drag start
    }
    
    e.stopPropagation();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!draggingFixture) return;
    const touch = e.touches[0];
    setTouchDragPosition({ x: touch.clientX, y: touch.clientY });
    // Remove e.preventDefault() - React's onTouchMove is passive by default
    e.stopPropagation();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!draggingFixture) return;
    
    console.log('Touch end, dragging:', draggingFixture.name);
    const touch = e.changedTouches[0];
    const x = touch.clientX;
    const y = touch.clientY;
    
    console.log('Drop position:', x, y);
    
    // IMPORTANT: Hide preview temporarily to get element behind it
    setTouchDragPosition(null); // This removes the preview from DOM
    
    // Small delay to let DOM update
    setTimeout(() => {
      const element = document.elementFromPoint(x, y);
      console.log('Element at point:', element?.tagName, element?.className);
      
      // Check if it's canvas or inside canvas container
      const stageCanvas = document.querySelector('canvas');
      console.log('Stage canvas found:', !!stageCanvas);
      
      const isOnStage = element?.tagName === 'CANVAS' || 
                       (stageCanvas && element && stageCanvas.parentElement?.contains(element));
      
      console.log('Is on stage:', isOnStage);
      
      if (isOnStage) {
        console.log('Dispatching fixtureDropped event');
        const event = new CustomEvent('fixtureDropped', {
          detail: {
            fixture: draggingFixture,
            x: x,
            y: y
          }
        });
        window.dispatchEvent(event);
      } else {
        console.log('Not on stage, adding to center');
        onAddItem(draggingFixture, selectedGroup);
      }
      
      setDraggingFixture(null);
    }, 10); // 10ms delay for DOM to update
  };
  const handleDragStart = (e: React.DragEvent, fixture: Fixture) => {
    e.dataTransfer.setData("application/json", JSON.stringify(fixture));

    const img = new window.Image();
    img.src = iconUrl(fixture.icon);
    img.width = 50;
    img.height = 50;
    e.dataTransfer.setDragImage(img, 13, 13);
  };

  // Mobile version
  if (isMobile) {
    return (
      <>
        <div className="card">
          <div className="library-mobile-header">
            <div className="title">📚 Biblioteca</div>
            <div style={{fontSize: '11px', color: 'var(--mut)', marginTop: '4px'}}>
              Toque para adicionar ou arraste para o palco
            </div>
          </div>

          {/* Groups Section */}
          <div className="collapsible-section">
            <div className="collapsible-header" onClick={() => setGroupsOpen(!groupsOpen)}>
              <span className="library-section-title">🏷️ Grupos ({groups.length})</span>
              <span className={`chevron ${groupsOpen ? 'open' : ''}`}>▼</span>
            </div>
            <div className={`collapsible-content ${groupsOpen ? 'open' : ''}`}>
              <div className="library-section">
                <button className="btn" onClick={() => onAddGroup(`Vara ${groups.length + 1}`)} style={{width: '100%', marginBottom: '12px'}}>
                  ➕ Nova Vara
                </button>
                <div className="list">
                  {groups.map((group) => (
                    <div
                      key={group.id}
                      className={`item ${selectedGroup === group.id ? "selected" : ""}`}
                      onClick={() => setSelectedGroup(group.id)}
                    >
                      <span style={{fontSize: '20px'}}>📁</span>
                      <div className="fixture-info">
                        <div className="fixture-name">{group.name}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Fixtures Section */}
          <div className="collapsible-section">
            <div className="collapsible-header" onClick={() => setItemsOpen(!itemsOpen)}>
              <span className="library-section-title">💡 Equipamentos ({FIXTURES.length})</span>
              <span className={`chevron ${itemsOpen ? 'open' : ''}`}>▼</span>
            </div>
            <div className={`collapsible-content ${itemsOpen ? 'open' : ''}`}>
              <div className="library-section">
                <div className="list">
                  {FIXTURES.map((fixture) => (
                    <div
                      key={fixture.id}
                      className={`item ${draggingFixture?.id === fixture.id ? 'dragging' : ''}`}
                      onClick={() => {
                        // Only add on click if not dragging
                        if (!draggingFixture) {
                          onAddItem(fixture, selectedGroup);
                        }
                      }}
                      onTouchStart={(e) => handleTouchStart(e, fixture)}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                      onTouchCancel={() => {
                        setDraggingFixture(null);
                        setTouchDragPosition(null);
                      }}
                      style={{ 
                        touchAction: 'none', 
                        userSelect: 'none',
                        opacity: draggingFixture?.id === fixture.id ? 0.3 : 1,
                        transition: 'opacity 0.2s'
                      }}
                    >
                      <FixtureIcon fixture={fixture} size={40} />
                      <div className="fixture-info">
                        <div className="fixture-name">{fixture.name}</div>
                        <div className="fixture-meta">
                          {fixtureMeta(fixture)}
                          </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Actions Section */}
          <div className="collapsible-section">
            <div className="collapsible-header" onClick={() => setActionsOpen(!actionsOpen)}>
              <span className="library-section-title">⚡ Ações</span>
              <span className={`chevron ${actionsOpen ? 'open' : ''}`}>▼</span>
            </div>
            <div className={`collapsible-content ${actionsOpen ? 'open' : ''}`}>
              <div className="library-section">
                <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                  <button className="btn" onClick={onAutoPatch} style={{width: '100%'}}>
                    🔧 Auto-patch DMX
                  </button>
                  <button className="btn danger" onClick={onRemoveSelected} style={{width: '100%'}}>
                    🗑️ Remover Selecionado
                  </button>
                  <div style={{marginTop: '8px', marginBottom: '4px', fontSize: '11px', color: 'var(--mut)', textAlign: 'center'}}>
                    💡 Tamanho ajustado automaticamente para mobile
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Touch drag preview */}
        {draggingFixture && touchDragPosition && (
          <div
            style={{
              position: 'fixed',
              left: touchDragPosition.x - 40,
              top: touchDragPosition.y - 40,
              width: '80px',
              height: '80px',
              opacity: 0.9,
              pointerEvents: 'none',
              zIndex: 99999,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#fff',
              borderRadius: '16px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
              border: '3px solid #0ea5e9',
              animation: 'pulse 0.5s ease-in-out infinite alternate',
            }}
          >
            <FixtureIcon fixture={draggingFixture} size={48} />
            <div style={{
              fontSize: '10px',
              fontWeight: 600,
              marginTop: '4px',
              textAlign: 'center',
              maxWidth: '70px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {draggingFixture.name.split(' ')[0]}
            </div>
          </div>
        )}
      </>
    );
  }

  // Desktop version
  return (
    <div className="card pad">
      <div className="title">Biblioteca de Itens</div>
      <div className="tools">
        <span className="pill muted">Clique ou arraste</span>
        <button className="btn" onClick={onAutoPatch}>
          Auto‑patch DMX
        </button>
        <button className="btn danger" onClick={onRemoveSelected}>
          Remover selecionado
        </button>
        <div className="sep"></div> {/* Separator */}
        <span className="pill muted">Tamanho do Palco</span>
        <button className="btn" onClick={() => onSizeChange(800)}>
          800px
        </button>
        <button className="btn" onClick={() => onSizeChange(1200)}>
          1200px
        </button>
        <button className="btn" onClick={() => onSizeChange(1600)}>
          1600px
        </button>
      </div>
      <div className="title">Grupos</div>
      <div className="tools">
        <button className="btn" onClick={() => onAddGroup(`Vara ${groups.length + 1}`)}>
          Nova Vara
        </button>
      </div>
      <div className="list">
        {groups.map((group) => (
          <div
            key={group.id}
            className={`item ${selectedGroup === group.id ? "selected" : ""}`}
            onClick={() => setSelectedGroup(group.id)}
          >
            {group.name}
          </div>
        ))}
      </div>
      {STAGE_ICON_CATEGORIES.map((category) => (
        <React.Fragment key={category.key}>
          <div className="title" style={{ marginTop: "12px" }}>
            {category.label}
          </div>
          <div className="list">
            {FIXTURES.filter((fixture) => fixture.category === category.key).map(
              (fixture) => (
                <div
                  key={fixture.id}
                  className="item"
                  onClick={() => onAddItem(fixture, selectedGroup)}
                  draggable="true"
                  onDragStart={(e) => handleDragStart(e, fixture)}
                >
                  <FixtureIcon fixture={fixture} size={36} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "12px" }}>
                      {fixture.name}
                    </div>
                    <div className="muted" style={{ fontSize: "11px" }}>
                      {fixtureMeta(fixture)}
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
