import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { GripVertical, Save, LogOut } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const [paintings, setPaintings] = useState([]);
  const [featuredIds, setFeaturedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingFeatured, setSavingFeatured] = useState(false);
  const [savingOrder, setSavingOrder] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch all paintings
      const paintingsData = await pb.collection('paintings').getFullList({
        sort: '-created',
        $autoCancel: false
      });

      // Fetch featured paintings
      const featuredData = await pb.collection('featured_paintings').getFullList({
        $autoCancel: false
      });
      const currentFeaturedIds = featuredData.map(f => f.painting_id);
      setFeaturedIds(currentFeaturedIds);

      // Fetch order
      const orderData = await pb.collection('painting_order').getFullList({
        sort: 'order_index',
        $autoCancel: false
      });

      // Sort paintings based on order_index
      if (orderData.length > 0) {
        const orderMap = new Map(orderData.map(o => [o.painting_id, o.order_index]));
        paintingsData.sort((a, b) => {
          const orderA = orderMap.has(a.id) ? orderMap.get(a.id) : 999999;
          const orderB = orderMap.has(b.id) ? orderMap.get(b.id) : 999999;
          return orderA - orderB;
        });
      }

      setPaintings(paintingsData);
    } catch (error) {
      console.error('Error fetching admin data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleFeaturedToggle = (paintingId) => {
    setFeaturedIds(prev => {
      if (prev.includes(paintingId)) {
        return prev.filter(id => id !== paintingId);
      } else {
        if (prev.length >= 4) {
          toast.error('Maximum 4 featured paintings allowed');
          return prev;
        }
        return [...prev, paintingId];
      }
    });
  };

  const saveFeaturedPaintings = async () => {
    setSavingFeatured(true);
    try {
      // Delete existing featured
      const existing = await pb.collection('featured_paintings').getFullList({ $autoCancel: false });
      for (const item of existing) {
        await pb.collection('featured_paintings').delete(item.id, { $autoCancel: false });
      }

      // Create new featured
      for (let i = 0; i < featuredIds.length; i++) {
        await pb.collection('featured_paintings').create({
          painting_id: featuredIds[i],
          featured_order: i + 1
        }, { $autoCancel: false });
      }

      toast.success('Featured paintings updated successfully');
    } catch (error) {
      console.error('Error saving featured:', error);
      toast.error('Failed to save featured paintings');
    } finally {
      setSavingFeatured(false);
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(paintings);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setPaintings(items);
  };

  const savePaintingOrder = async () => {
    setSavingOrder(true);
    try {
      // Delete existing order
      const existing = await pb.collection('painting_order').getFullList({ $autoCancel: false });
      for (const item of existing) {
        await pb.collection('painting_order').delete(item.id, { $autoCancel: false });
      }

      // Create new order
      for (let i = 0; i < paintings.length; i++) {
        await pb.collection('painting_order').create({
          painting_id: paintings[i].id,
          order_index: i
        }, { $autoCancel: false });
      }

      toast.success('Gallery order saved successfully');
    } catch (error) {
      console.error('Error saving order:', error);
      toast.error('Failed to save gallery order');
    } finally {
      setSavingOrder(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-24 bg-background px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Skeleton className="h-12 w-64 mb-12 bg-card" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="h-[500px] bg-card" />
          <Skeleton className="h-[500px] bg-card" />
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - A Canvas in Time</title>
      </Helmet>

      <div className="min-h-screen py-24 bg-background relative">
        <div className="noise-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex justify-between items-center mb-16 border-b border-primary/20 pb-8">
            <div>
              <h1 className="heading-serif text-4xl text-foreground tracking-wide mb-2">Studio Dashboard</h1>
              <p className="text-muted-foreground tracking-widest uppercase text-xs">Manage your gallery presentation</p>
            </div>
            <Button 
              variant="outline" 
              onClick={logout}
              className="rounded-none border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* FEATURED MANAGER */}
            <div className="glass-panel p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="heading-serif text-2xl text-primary tracking-wide">Featured Works</h2>
                <Button 
                  onClick={saveFeaturedPaintings} 
                  disabled={savingFeatured}
                  className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {savingFeatured ? 'Saving...' : 'Save Featured'}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mb-6">Select up to 4 paintings to display on the homepage.</p>
              
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar">
                {paintings.map(painting => (
                  <div key={painting.id} className="flex items-center space-x-4 p-4 border border-primary/10 bg-card/50 hover:bg-card transition-colors">
                    <Checkbox 
                      id={`featured-${painting.id}`}
                      checked={featuredIds.includes(painting.id)}
                      onCheckedChange={() => handleFeaturedToggle(painting.id)}
                      className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                    />
                    <div className="w-12 h-12 bg-black overflow-hidden border border-primary/20">
                      {painting.image ? (
                        <img src={pb.files.getUrl(painting, painting.image)} alt={painting.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-muted"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <label htmlFor={`featured-${painting.id}`} className="text-sm font-medium text-foreground cursor-pointer">
                        {painting.title}
                      </label>
                      <p className="text-xs text-muted-foreground">{painting.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ORDER MANAGER */}
            <div className="glass-panel p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="heading-serif text-2xl text-primary tracking-wide">Gallery Order</h2>
                <Button 
                  onClick={savePaintingOrder} 
                  disabled={savingOrder}
                  className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {savingOrder ? 'Saving...' : 'Save Order'}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mb-6">Drag and drop to reorder how paintings appear in the gallery.</p>

              <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="paintings-list">
                  {(provided) => (
                    <div 
                      {...provided.droppableProps} 
                      ref={provided.innerRef}
                      className="space-y-3 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar"
                    >
                      {paintings.map((painting, index) => (
                        <Draggable key={painting.id} draggableId={painting.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`flex items-center space-x-4 p-3 border ${snapshot.isDragging ? 'border-primary bg-card shadow-lg' : 'border-primary/10 bg-card/50'} transition-colors`}
                            >
                              <div {...provided.dragHandleProps} className="text-muted-foreground hover:text-primary cursor-grab active:cursor-grabbing p-2">
                                <GripVertical className="w-5 h-5" />
                              </div>
                              <div className="w-10 h-10 bg-black overflow-hidden border border-primary/20">
                                {painting.image ? (
                                  <img src={pb.files.getUrl(painting, painting.image)} alt={painting.title} className="w-full h-full object-cover" />
                                ) : (
                                  <div className="w-full h-full bg-muted"></div>
                                )}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-foreground">{painting.title}</p>
                              </div>
                              <div className="text-xs text-muted-foreground w-8 text-right">
                                #{index + 1}
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;