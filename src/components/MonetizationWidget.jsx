import React, { useState } from 'react';
import { DollarSign, Heart, Crown, Gift } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const MonetizationWidget = ({ variant = 'tipJar', artist }) => {
  const [tipAmount, setTipAmount] = useState(5);
  const [paid, setPaid] = useState(false);
  const [showTipModal, setShowTipModal] = useState(false);
  const { createSession } = usePaymentContext();

  const handleTip = async () => {
    try {
      await createSession();
      setPaid(true);
      setShowTipModal(false);
      // Show success message
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleSubscribe = async () => {
    try {
      await createSession();
      setPaid(true);
      // Show success message
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  if (variant === 'tipJar') {
    return (
      <>
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
              <Gift className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">Tip Jar</h3>
              <p className="text-sm text-text-secondary">Support {artist.name} directly</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-4">
            {[1, 5, 10].map((amount) => (
              <button
                key={amount}
                onClick={() => setTipAmount(amount)}
                className={`p-3 rounded-lg text-center transition-colors ${
                  tipAmount === amount
                    ? 'bg-accent text-black'
                    : 'bg-surface/50 text-text-secondary hover:text-text-primary'
                }`}
              >
                ${amount}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowTipModal(true)}
            className="w-full bg-accent hover:bg-accent/90 text-black px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Heart className="w-5 h-5" />
            Send Tip
          </button>
        </div>

        {/* Tip Modal */}
        {showTipModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="glass-effect rounded-xl p-6 w-full max-w-md">
              <h3 className="text-xl font-semibold mb-4">Send a Tip</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Amount ($)</label>
                <input
                  type="number"
                  value={tipAmount}
                  onChange={(e) => setTipAmount(Number(e.target.value))}
                  min="1"
                  className="w-full bg-surface border border-white/20 rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:border-accent"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Message (optional)</label>
                <textarea
                  placeholder="Thanks for the amazing music!"
                  className="w-full bg-surface border border-white/20 rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent resize-none"
                  rows="3"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowTipModal(false)}
                  className="flex-1 px-4 py-2 border border-white/20 rounded-lg text-text-secondary hover:text-text-primary transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTip}
                  className="flex-1 bg-accent hover:bg-accent/90 text-black px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Send ${tipAmount}
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (variant === 'subscribeButton') {
    return (
      <div className="glass-effect rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
            <Crown className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">Fan Subscription</h3>
            <p className="text-sm text-text-secondary">Get exclusive content & early access</p>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-2xl font-bold text-text-primary mb-1">$4.99/month</div>
          <div className="text-sm text-text-secondary">Cancel anytime</div>
        </div>

        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center gap-2 text-text-secondary">
            <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
            <span>Exclusive unreleased tracks</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary">
            <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
            <span>Behind-the-scenes content</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary">
            <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
            <span>Priority access to live streams</span>
          </div>
        </div>

        <button
          onClick={handleSubscribe}
          disabled={paid}
          className={`w-full px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
            paid
              ? 'bg-green-500 text-white cursor-default'
              : 'bg-primary hover:bg-primary/90 text-white'
          }`}
        >
          {paid ? (
            <>
              <Crown className="w-5 h-5" />
              Subscribed
            </>
          ) : (
            <>
              <Crown className="w-5 h-5" />
              Subscribe
            </>
          )}
        </button>
      </div>
    );
  }

  return null;
};

export default MonetizationWidget;